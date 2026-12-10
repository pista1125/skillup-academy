import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Bookmark, ChevronDown, ChevronRight, ChevronUp, Download, GripVertical, Loader2, Minus, Plus, RefreshCw, Save, Settings2, Trash2, X, ZoomIn, ZoomOut } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';
import { SvgPage } from '@/lib/vectorPdf/SvgPage';
import { SCREEN_FONT, createMeasure, ensureScreenFonts } from '@/lib/vectorPdf/fonts';
import { layoutInline } from '@/lib/vectorPdf/inline';
import { buildPdf, safeFileName } from '@/lib/vectorPdf/renderPdf';
import type { Inline, Measure } from '@/lib/vectorPdf/types';
import { GRADES, TYPE_BY_ID, groupsForGrade, typesForGrade } from './engine/catalog';
import type { TaskType } from './engine/types';
import { makeRng } from './engine/util';
import { DEFAULT_COUNT, composeDocument, type SheetConfig } from './render/compose';
import type { Density } from './render/layout';
import { PRESET_NAME_MAX, deletePreset, savePreset, subscribePresets, type Preset } from './presets';
import { useAuth } from '@/contexts/AuthContext';

interface IdokitoltoToolProps {
  onBack?: () => void;
}

interface Settings {
  title: string;
  selected: string[];
  mode: 'auto' | 'manual';
  counts: Record<string, number>;
  density: Density;
  grouped: boolean;
  withKey: boolean;
  variants: boolean;
}

const STORAGE_KEY = 'dz-idokitolto-v1';
const DEFAULTS: Settings = {
  title: 'Időkitöltő feladatlap',
  selected: ['w5-szorzas', 'w5-sorrend', 'w5-egesz-osszeadas', 'w5-tort-osszeadas', 'w5-szamegyenes-egesz'],
  mode: 'auto',
  counts: {},
  density: 'normal',
  grouped: true,
  withKey: true,
  variants: false,
};

function loadSettings(): Settings {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null');
    if (!raw || typeof raw !== 'object') return DEFAULTS;
    const merged: Settings = { ...DEFAULTS, ...raw };
    merged.selected = (Array.isArray(merged.selected) ? merged.selected : []).filter((id) => TYPE_BY_ID[id]);
    return merged;
  } catch {
    return DEFAULTS;
  }
}

const newSeed = () => Math.floor(Math.random() * 1_000_000_000);

const DENSITIES: { id: Density; label: string }[] = [
  { id: 'laza', label: 'Laza' },
  { id: 'normal', label: 'Normál' },
  { id: 'suru', label: 'Sűrű' },
];

/** Egy feladat szövege kicsiben, ugyanazzal a szedéssel, mint a lapon. */
function InlinePreview({ inline, measure }: { inline: Inline; measure: Measure }) {
  const box = useMemo(() => layoutInline(inline, 10, measure), [inline, measure]);
  const top = box.asc + 0.6;
  const height = top + box.desc + 0.6;
  return (
    <svg
      viewBox={`0 ${-top} ${box.w} ${height}`}
      style={{ height: `${height * 3}px`, width: `${box.w * 3}px`, fontFamily: `${SCREEN_FONT}, sans-serif`, fontKerning: 'none', whiteSpace: 'pre' }}
      className="shrink-0 text-foreground"
      aria-hidden
    >
      {box.cmds.map((c, i) => {
        if (c.k === 'text') return <text key={i} x={c.x} y={c.y} fontSize={c.size * 0.352778} fill="currentColor">{c.s}</text>;
        if (c.k === 'line') return <line key={i} x1={c.x1} y1={c.y1} x2={c.x2} y2={c.y2} stroke="currentColor" strokeWidth={c.w} />;
        if (c.k === 'rect') return <rect key={i} x={c.x} y={c.y} width={c.w} height={c.h} fill={c.fill ? 'currentColor' : 'none'} stroke={c.fill ? 'none' : 'currentColor'} strokeWidth={c.lw} />;
        if (c.k === 'poly') return <polyline key={i} points={c.pts.map((p) => p.join(',')).join(' ')} fill="none" stroke="currentColor" strokeWidth={c.lw} />;
        return null;
      })}
    </svg>
  );
}

/**
 * Darabszám-mező: gépelés közben a saját szövegét mutatja, és csak érvényes számot ad tovább.
 * Üresen hagyva „auto” (automatikus módban), kilépéskor visszaáll a tényleges értékre.
 */
function CountInput({ value, auto, label, onCommit }: { value: number; auto: boolean; label: string; onCommit: (n: number | null) => void }) {
  const [draft, setDraft] = useState<string | null>(null);
  const shown = draft ?? (auto ? '' : String(value));
  return (
    <input
      type="text" inputMode="numeric" aria-label={label}
      value={shown} placeholder={auto ? String(value) : undefined}
      onFocus={(e) => e.target.select()}
      onChange={(e) => {
        const s = e.target.value.replace(/\D/g, '').slice(0, 2);
        setDraft(s);
        const n = Number(s);
        if (s !== '' && n >= 1) onCommit(Math.min(60, n));
      }}
      onBlur={() => { if (draft === '' && auto !== true) onCommit(null); setDraft(null); }}
      onKeyDown={(e) => { if (e.key === 'Enter') (e.target as HTMLInputElement).blur(); }}
      className="h-6 w-10 border-x bg-transparent text-center text-sm font-semibold tabular-nums outline-none placeholder:font-normal placeholder:text-muted-foreground"
    />
  );
}

function exampleOf(type: TaskType): Inline {
  return type.gen(makeRng(20261208)).body;
}

export function IdokitoltoTool({ onBack }: IdokitoltoToolProps) {
  const [settings, setSettings] = useState<Settings>(loadSettings);
  const [seed, setSeed] = useState(newSeed);
  const [measure, setMeasure] = useState<Measure | null>(null);
  const [fontError, setFontError] = useState(false);
  const [exporting, setExporting] = useState(false);
  const firstWithTypes = GRADES.find((g) => typesForGrade(g).length > 0) ?? 5;
  const [grade, setGrade] = useState<number>(() => TYPE_BY_ID[settings.selected[0]]?.grade ?? firstWithTypes);

  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});
  const [activePage, setActivePage] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [mobileTab, setMobileTab] = useState<'pick' | 'preview'>('pick');
  const rootRef = useRef<HTMLDivElement>(null);
  const paneRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | null>(null);
  const [pane, setPane] = useState({ w: 900, h: 600 });

  // Az eszköz a képernyő maradék magasságát tölti ki, így a két panel külön görgethető.
  useLayoutEffect(() => {
    const calc = () => {
      const el = rootRef.current;
      if (el) setHeight(Math.max(520, window.innerHeight - (el.getBoundingClientRect().top + window.scrollY) - 12));
    };
    calc();
    window.addEventListener('resize', calc);
    return () => window.removeEventListener('resize', calc);
  }, []);

  useLayoutEffect(() => {
    const el = paneRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => setPane({ w: el.clientWidth, h: el.clientHeight }));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let alive = true;
    Promise.all([createMeasure(), ensureScreenFonts()])
      .then(([m]) => { if (alive) setMeasure(() => m); })
      .catch(() => { if (alive) setFontError(true); });
    return () => { alive = false; };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch { /* a beállítások mentése nem létfontosságú */ }
  }, [settings]);

  // ── Mentett összeállítások ──
  const { user } = useAuth();
  const uid = user?.uid ?? null;
  const [presets, setPresets] = useState<Preset[]>([]);
  const [activePresetId, setActivePresetId] = useState<string | null>(null);
  const [presetName, setPresetName] = useState('');
  const [presetsOpen, setPresetsOpen] = useState(false);
  const [savingPreset, setSavingPreset] = useState(false);
  useEffect(() => subscribePresets(uid, DEFAULTS, setPresets), [uid]);
  const activePreset = presets.find((p) => p.id === activePresetId) ?? null;

  const openPresets = (open: boolean) => {
    setPresetsOpen(open);
    if (open) setPresetName(activePreset?.name ?? (settings.title.trim() || DEFAULTS.title));
  };

  const storePreset = async () => {
    const name = presetName.trim();
    if (!name || !settings.selected.length) return;
    const same = presets.find((p) => p.name.toLocaleLowerCase('hu') === name.toLocaleLowerCase('hu'));
    setSavingPreset(true);
    try {
      const id = await savePreset(uid, { id: same?.id, name, settings, seed }, DEFAULTS);
      setActivePresetId(id);
      toast.success(same ? `„${name}” frissítve.` : `„${name}” elmentve.`);
    } catch (e) {
      console.error('Összeállítás mentése:', e);
      toast.error('Nem sikerült menteni az összeállítást.');
    } finally {
      setSavingPreset(false);
    }
  };

  const loadPreset = (p: Preset) => {
    setSettings(p.settings);
    setSeed(p.seed);
    setActivePresetId(p.id);
    setActivePage(0);
    const g = TYPE_BY_ID[p.settings.selected[0]]?.grade;
    if (g) setGrade(g);
    setPresetsOpen(false);
    toast.success(`„${p.name}” betöltve.`);
  };

  const removePreset = async (p: Preset) => {
    if (!window.confirm(`Törlöd a(z) „${p.name}” összeállítást?`)) return;
    try {
      await deletePreset(uid, p.id);
      if (activePresetId === p.id) setActivePresetId(null);
    } catch (e) {
      console.error('Összeállítás törlése:', e);
      toast.error('Nem sikerült törölni.');
    }
  };

  const patch = (p: Partial<Settings>) => setSettings((s) => ({ ...s, ...p }));
  const title = settings.title.trim() || DEFAULTS.title;

  const config: SheetConfig = useMemo(() => ({
    typeIds: settings.selected,
    mode: settings.mode,
    counts: settings.counts,
    grouped: settings.grouped,
    seed,
    withKey: settings.withKey,
    style: { title, density: settings.density },
  }), [settings.selected, settings.mode, settings.counts, settings.grouped, settings.withKey, settings.density, seed, title]);

  const doc = useMemo(
    () => (measure && config.typeIds.length ? composeDocument(config, settings.variants, measure) : null),
    [measure, config, settings.variants],
  );

  const examples = useMemo(() => {
    const out: Record<string, Inline> = {};
    typesForGrade(grade).forEach((t) => { out[t.id] = exampleOf(t); });
    return out;
  }, [grade]);

  // A „Lap tartalma” fül mintái: bármelyik évfolyamról lehetnek típusok.
  const pickedExamples = useMemo(() => {
    const out: Record<string, Inline> = {};
    settings.selected.forEach((id) => { if (TYPE_BY_ID[id]) out[id] = examples[id] ?? exampleOf(TYPE_BY_ID[id]); });
    return out;
  }, [settings.selected, examples]);

  /** A kijelölésből kivett típus darabszáma is törlődik, így visszavéve újra „auto”. */
  const withoutCounts = (counts: Record<string, number>, ids: string[]) =>
    Object.fromEntries(Object.entries(counts).filter(([id]) => !ids.includes(id)));

  const toggle = (id: string) => (settings.selected.includes(id)
    ? patch({ selected: settings.selected.filter((x) => x !== id), counts: withoutCounts(settings.counts, [id]) })
    : patch({ selected: [...settings.selected, id] }));

  const toggleGroup = (types: TaskType[]) => {
    const ids = types.map((t) => t.id);
    const all = ids.every((id) => settings.selected.includes(id));
    patch(all
      ? { selected: settings.selected.filter((id) => !ids.includes(id)), counts: withoutCounts(settings.counts, ids) }
      : { selected: [...new Set([...settings.selected, ...ids])] });
  };

  /** null: „auto” (a típus kitölti a maradék helyet). */
  const setCountValue = (id: string, n: number | null) => setSettings((s) => {
    const counts = { ...s.counts };
    if (n === null || !Number.isFinite(n)) delete counts[id];
    else counts[id] = Math.min(60, Math.max(1, Math.round(n)));
    return { ...s, counts };
  });

  const moveType = (from: number, to: number) => setSettings((s) => {
    if (from === to || from < 0 || to < 0 || from >= s.selected.length || to >= s.selected.length) return s;
    const selected = [...s.selected];
    const [id] = selected.splice(from, 1);
    selected.splice(to, 0, id);
    return { ...s, selected };
  });

  const download = async () => {
    if (!doc?.pages.length) return;
    setExporting(true);
    try {
      const pdf = await buildPdf(doc.pages, title);
      pdf.save(`${safeFileName(title)}.pdf`);
      toast.success('A feladatlap letöltve.');
    } catch (e) {
      console.error('Időkitöltő PDF hiba:', e);
      toast.error('Nem sikerült elkészíteni a PDF-et.');
    } finally {
      setExporting(false);
    }
  };

  const sheet = doc?.sheets[0];
  const overflow = !!sheet && sheet.taskPages.length > 1;

  /** A sorban mutatott darabszám: rögzített, kézi alapérték vagy a lapra ténylegesen került szám. */
  const shownCount = (id: string) =>
    settings.counts[id] ?? (settings.mode === 'manual' ? DEFAULT_COUNT : sheet?.perType[id] ?? DEFAULT_COUNT);
  const stepCount = (id: string, delta: number) => setCountValue(id, shownCount(id) + delta);

  const [leftTab, setLeftTab] = useState<'types' | 'order'>('types');
  const [dragArmed, setDragArmed] = useState<string | null>(null);
  const [dragFrom, setDragFrom] = useState<number | null>(null);
  const [dragOver, setDragOver] = useState<number | null>(null);
  const endDrag = () => { setDragArmed(null); setDragFrom(null); setDragOver(null); };
  const tabs = useMemo(() => {
    if (!doc) return [];
    return doc.sheets.flatMap((s, si) => {
      const variant = doc.sheets.length > 1 ? `${si === 0 ? 'A' : 'B'} – ` : '';
      const multi = s.taskPages.length > 1;
      return [
        ...s.taskPages.map((_, i) => `${variant}Feladatlap${multi ? ` ${i + 1}.` : ''}`),
        ...s.keyPages.map((_, i) => `${variant}Megoldókulcs${s.keyPages.length > 1 ? ` ${i + 1}.` : ''}`),
      ];
    });
  }, [doc]);
  const pageIndex = Math.min(activePage, Math.max(0, tabs.length - 1));
  const page = doc?.pages[pageIndex];

  // A lap a panelhez igazodik: alapból teljesen kifér, nagyítva a panel szélességét tölti ki.
  const pad = 24;
  const fitWidth = Math.min(pane.w - pad, ((pane.h - pad) * 297) / 210);
  const pageWidth = Math.max(280, zoomed ? pane.w - pad : fitWidth);

  const segment = (on: boolean) => cn(
    'rounded-md px-2.5 py-1 text-sm font-medium transition-colors',
    on ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:bg-background hover:text-foreground',
  );

  return (
    <div
      ref={rootRef}
      className="mx-auto flex w-full max-w-[1800px] flex-col gap-2 px-2 sm:px-3"
      style={{ height: height ?? undefined, minHeight: 520 }}
    >
      {/* Keskeny képernyőn a két panel fülekkel váltható. */}
      <div className="grid shrink-0 grid-cols-2 gap-1 rounded-lg bg-muted p-1 lg:hidden">
        {([['pick', `Összeállítás (${settings.selected.length})`], ['preview', 'Előnézet']] as const).map(([id, label]) => (
          <button key={id} type="button" onClick={() => setMobileTab(id)} aria-pressed={mobileTab === id} className={segment(mobileTab === id)}>
            {label}
          </button>
        ))}
      </div>

      <div className="grid min-h-0 flex-1 gap-3 lg:grid-cols-[390px_minmax(0,1fr)]">
        {/* ─── Bal: válogatás ───────────────────────────────────────── */}
        <aside className={cn('min-h-0 flex-col overflow-hidden rounded-xl border bg-card', mobileTab === 'pick' ? 'flex' : 'hidden lg:flex')}>
          <div className="shrink-0 border-b p-3">
            <div className="mb-2.5 flex items-center gap-2">
              {onBack && (
                <Button variant="ghost" size="icon" onClick={onBack} className="h-8 w-8 shrink-0" aria-label="Vissza">
                  <ArrowLeft className="h-4 w-4" />
                </Button>
              )}
              <h1 className="text-lg font-bold leading-tight">Időkitöltő feladatlap</h1>
              <Popover open={presetsOpen} onOpenChange={openPresets}>
                <PopoverTrigger asChild>
                  <Button variant="outline" size="sm" className="ml-auto h-8 gap-1.5" title="Mentett összeállítások">
                    <Bookmark className="h-4 w-4" />
                    <span className="max-w-[110px] truncate">{activePreset ? activePreset.name : 'Mentettek'}</span>
                    {presets.length > 0 && !activePreset && (
                      <span className="rounded-full bg-muted px-1.5 text-xs font-semibold tabular-nums">{presets.length}</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent align="end" className="w-80 space-y-3">
                  <div>
                    <p className="mb-1.5 text-sm font-semibold">A mostani összeállítás mentése</p>
                    <form className="flex gap-1.5" onSubmit={(e) => { e.preventDefault(); void storePreset(); }}>
                      <Input
                        value={presetName} maxLength={PRESET_NAME_MAX} placeholder="Név, pl. 6.b – törtek"
                        onChange={(e) => setPresetName(e.target.value)} className="h-9" aria-label="Az összeállítás neve"
                      />
                      <Button type="submit" size="sm" className="h-9 shrink-0 gap-1" disabled={!presetName.trim() || !settings.selected.length || savingPreset}>
                        {savingPreset ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} Mentés
                      </Button>
                    </form>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {!settings.selected.length
                        ? 'Előbb jelölj ki legalább egy feladattípust.'
                        : presets.some((p) => p.name.toLocaleLowerCase('hu') === presetName.trim().toLocaleLowerCase('hu'))
                          ? 'Ilyen nevű már van: a mentés felülírja.'
                          : uid ? 'A fiókodba mentjük, minden gépen eléred.' : 'Bejelentkezés nélkül csak ebbe a böngészőbe mentjük.'}
                    </p>
                  </div>
                  <div className="border-t pt-2">
                    <p className="mb-1 text-sm font-semibold">Mentett összeállítások</p>
                    {presets.length === 0 ? (
                      <p className="text-xs text-muted-foreground">Még nincs mentett összeállításod. A mentés a kijelölt típusokat, a beállításokat és a számokat is megőrzi, így ugyanazt a lapot később újra kinyomtathatod.</p>
                    ) : (
                      <ul className="max-h-64 space-y-0.5 overflow-y-auto">
                        {presets.map((p) => (
                          <li key={p.id} className={cn('flex items-center gap-1 rounded-md', p.id === activePresetId && 'bg-primary/10')}>
                            <button type="button" onClick={() => loadPreset(p)} className="min-w-0 flex-1 rounded-md px-2 py-1.5 text-left hover:bg-muted">
                              <span className="block truncate text-sm font-medium">{p.name}</span>
                              <span className="block text-xs text-muted-foreground">
                                {p.settings.selected.length} típus · {[...new Set(p.settings.selected.map((id) => TYPE_BY_ID[id]?.grade).filter(Boolean))].sort((a, b) => a! - b!).map((g) => `${g}.`).join(', ')} o.
                              </span>
                            </button>
                            <button type="button" onClick={() => void removePreset(p)} aria-label={`${p.name} törlése`} className="shrink-0 rounded-md p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive">
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </PopoverContent>
              </Popover>
            </div>
            <div className="mb-2.5 grid grid-cols-2 gap-1 rounded-lg bg-muted p-1" role="tablist" aria-label="Panel">
              {([['types', 'Feladattípusok'], ['order', `A lap tartalma (${settings.selected.length})`]] as const).map(([id, label]) => (
                <button key={id} type="button" role="tab" aria-selected={leftTab === id} onClick={() => setLeftTab(id)} className={segment(leftTab === id)}>
                  {label}
                </button>
              ))}
            </div>
            {leftTab === 'types' && (
            <div className="grid grid-cols-6 gap-1" role="tablist" aria-label="Évfolyam">
              {GRADES.map((g) => {
                const available = typesForGrade(g).length > 0;
                const picked = settings.selected.filter((id) => TYPE_BY_ID[id]?.grade === g).length;
                return (
                  <button
                    key={g} type="button" role="tab" aria-selected={grade === g} disabled={!available}
                    title={available ? `${g}. osztály` : 'Hamarosan'}
                    onClick={() => setGrade(g)}
                    className={cn(
                      'relative rounded-lg border py-1.5 text-sm font-semibold transition-colors',
                      grade === g ? 'border-primary bg-primary text-primary-foreground' : 'bg-background hover:bg-muted',
                      !available && 'cursor-not-allowed opacity-35 hover:bg-background',
                    )}
                  >
                    {g}.
                    {picked > 0 && (
                      <span className="absolute -right-1 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-emerald-500 px-1 text-[10px] font-bold text-white">
                        {picked}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            )}
          </div>

          {leftTab === 'types' ? (
          <>
          <div className="min-h-0 flex-1 overflow-y-auto p-2">
            {groupsForGrade(grade).map(({ group, types }) => {
              const picked = types.filter((t) => settings.selected.includes(t.id)).length;
              const open = openGroups[group] ?? picked > 0;
              return (
                <div key={group} className="mb-1">
                  <div className="flex items-center gap-1">
                    <button
                      type="button" aria-expanded={open}
                      onClick={() => setOpenGroups((o) => ({ ...o, [group]: !open }))}
                      className="flex min-w-0 flex-1 items-center gap-1.5 rounded-lg px-2 py-2 text-left hover:bg-muted"
                    >
                      <ChevronRight className={cn('h-4 w-4 shrink-0 text-muted-foreground transition-transform', open && 'rotate-90')} />
                      <span className="truncate text-sm font-semibold">{group}</span>
                      <span className={cn('ml-auto shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold tabular-nums', picked ? 'bg-primary/10 text-primary' : 'text-muted-foreground')}>
                        {picked}/{types.length}
                      </span>
                    </button>
                    <button type="button" onClick={() => toggleGroup(types)} className="shrink-0 rounded-md px-2 py-1 text-xs text-primary hover:bg-primary/10">
                      {picked === types.length ? 'egyik sem' : 'mind'}
                    </button>
                  </div>
                  {open && (
                    <ul className="mb-1.5 ml-3 border-l pl-1.5">
                      {types.map((t) => {
                        const on = settings.selected.includes(t.id);
                        return (
                          <li key={t.id}>
                            <label className={cn('flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5', on ? 'bg-primary/5' : 'hover:bg-muted/60')}>
                              <Checkbox checked={on} onCheckedChange={() => toggle(t.id)} />
                              <span className="min-w-0 flex-1 text-sm leading-snug">{t.title}</span>
                              {measure && (
                                <span className="max-w-[46%] shrink-0 overflow-hidden text-muted-foreground">
                                  <InlinePreview inline={examples[t.id] ?? []} measure={measure} />
                                </span>
                              )}
                            </label>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex shrink-0 items-center justify-between gap-2 border-t bg-muted/40 px-3 py-2">
            <span className="text-xs font-semibold text-muted-foreground">Kijelölve: {settings.selected.length} típus</span>
            {settings.selected.length > 0 && (
              <button type="button" onClick={() => setLeftTab('order')} className="text-xs font-medium text-primary underline-offset-2 hover:underline">
                Sorrend és darabszám →
              </button>
            )}
          </div>
          </>
          ) : (
          <>
          <div className="min-h-0 flex-1 overflow-y-auto p-2">
            {!settings.grouped && settings.selected.length > 1 && (
              <p className="mb-2 rounded-lg bg-amber-50 px-2.5 py-1.5 text-xs text-amber-700 dark:bg-amber-950/40 dark:text-amber-400">
                A feladatok most összekeverve kerülnek a lapra, így a sorrend nem érvényesül. A Beállításokban kapcsold be a „Témánként csoportosítva” opciót.
              </p>
            )}
            {settings.selected.length === 0 ? (
              <p className="p-3 text-sm text-muted-foreground">
                Még nincs kiválasztott típus. A „Feladattípusok” fülön pipáld ki, miből legyenek feladatok. Több évfolyamból is válogathatsz.
              </p>
            ) : (
              <ol className="space-y-1">
                {settings.selected.map((id, i) => {
                  const t = TYPE_BY_ID[id];
                  if (!t) return null;
                  const pinned = settings.counts[id] !== undefined;
                  const auto = settings.mode === 'auto' && !pinned;
                  const count = shownCount(id);
                  const target = dragOver === i && dragFrom !== null && dragFrom !== i;
                  return (
                    <li
                      key={id}
                      draggable={dragArmed === id}
                      onDragStart={(e) => { setDragFrom(i); e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', id); }}
                      onDragOver={(e) => { if (dragFrom === null) return; e.preventDefault(); setDragOver(i); }}
                      onDrop={(e) => { e.preventDefault(); if (dragFrom !== null) moveType(dragFrom, i); endDrag(); }}
                      onDragEnd={endDrag}
                      className={cn(
                        'rounded-lg border bg-background p-1.5 transition-colors',
                        dragFrom === i && 'opacity-50',
                        target && (dragFrom! < i ? 'border-b-2 border-b-primary' : 'border-t-2 border-t-primary'),
                      )}
                    >
                      <div className="flex items-start gap-1">
                        <button
                          type="button" aria-label="Húzd az átrendezéshez" title="Húzd az átrendezéshez"
                          onPointerDown={() => setDragArmed(id)} onPointerUp={() => setDragArmed(null)}
                          className="mt-0.5 shrink-0 cursor-grab rounded p-1 text-muted-foreground hover:bg-muted active:cursor-grabbing"
                        >
                          <GripVertical className="h-4 w-4" />
                        </button>
                        <span className="mt-1 w-5 shrink-0 text-right text-sm font-semibold tabular-nums text-muted-foreground">{i + 1}.</span>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium leading-snug">{t.title}</p>
                          <p className="text-xs text-muted-foreground">{t.grade}. o. · {t.group}</p>
                          {measure && pickedExamples[id] && (
                            <div className="mt-0.5 overflow-hidden text-muted-foreground">
                              <InlinePreview inline={pickedExamples[id]} measure={measure} />
                            </div>
                          )}
                        </div>
                        <div className="flex shrink-0 flex-col">
                          <button type="button" onClick={() => moveType(i, i - 1)} disabled={i === 0} aria-label="Feljebb" title="Feljebb" className="rounded p-0.5 text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-30">
                            <ChevronUp className="h-4 w-4" />
                          </button>
                          <button type="button" onClick={() => moveType(i, i + 1)} disabled={i === settings.selected.length - 1} aria-label="Lejjebb" title="Lejjebb" className="rounded p-0.5 text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-30">
                            <ChevronDown className="h-4 w-4" />
                          </button>
                        </div>
                        <button type="button" onClick={() => toggle(id)} aria-label={`${t.title} eltávolítása`} title="Eltávolítás" className="shrink-0 rounded p-1 text-muted-foreground hover:bg-destructive/10 hover:text-destructive">
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="mt-1 flex items-center gap-1.5 pl-[3.25rem]">
                        <span className="text-xs text-muted-foreground">Darab:</span>
                        <div className="flex items-center rounded-md border">
                          <button type="button" onClick={() => stepCount(id, -1)} disabled={count <= 1} aria-label="Kevesebb" className="rounded-l-md p-1 hover:bg-muted disabled:opacity-30"><Minus className="h-3.5 w-3.5" /></button>
                          <CountInput
                            value={count} auto={auto} label={`${t.title} – darabszám`}
                            onCommit={(n) => setCountValue(id, n === null && settings.mode === 'manual' ? DEFAULT_COUNT : n)}
                          />
                          <button type="button" onClick={() => stepCount(id, 1)} disabled={count >= 60} aria-label="Több" className="rounded-r-md p-1 hover:bg-muted disabled:opacity-30"><Plus className="h-3.5 w-3.5" /></button>
                        </div>
                        {settings.mode === 'auto' && (auto ? (
                          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground" title="Kitölti a lap maradék helyét">auto</span>
                        ) : (
                          <button type="button" onClick={() => setCountValue(id, null)} className="text-xs text-primary underline-offset-2 hover:underline" title="Ez a típus újra kitölti a maradék helyet">
                            vissza auto-ra
                          </button>
                        ))}
                        {settings.mode === 'auto' && pinned && sheet && sheet.perType[id] !== undefined && sheet.perType[id] < count && (
                          <span className="text-xs text-amber-600" title="Ebből a típusból nem készíthető több különböző feladat, vagy nem fér el">lapon: {sheet.perType[id]}</span>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ol>
            )}
          </div>

          <div className="shrink-0 border-t bg-muted/40 px-3 py-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs text-muted-foreground">
                {settings.mode === 'auto'
                  ? 'Az „auto” típusok kitöltik a lapot, a megadott számú típusból pontosan annyi lesz.'
                  : 'Minden típusból pontosan a megadott számú feladat kerül a lapra.'}
              </span>
              {settings.selected.length > 0 && (
                <button type="button" onClick={() => patch({ selected: [], counts: {} })} className="shrink-0 text-xs text-muted-foreground underline-offset-2 hover:underline">
                  Mind törlése
                </button>
              )}
            </div>
          </div>
          </>
          )}
        </aside>

        {/* ─── Jobb: beállítások és a lap ───────────────────────────── */}
        <section className={cn('min-h-0 min-w-0 flex-col overflow-hidden rounded-xl border bg-card', mobileTab === 'preview' ? 'flex' : 'hidden lg:flex')}>
          <div className="flex shrink-0 flex-wrap items-center gap-2 border-b p-2.5">
            <Input
              value={settings.title} maxLength={48} aria-label="A lap címe" placeholder="A lap címe"
              onChange={(e) => patch({ title: e.target.value })} className="h-9 w-full sm:w-56"
            />
            <div className="flex rounded-lg bg-muted p-0.5" role="group" aria-label="Mennyiség">
              {([['auto', 'Egy teli oldal'], ['manual', 'Darabszám']] as const).map(([id, label]) => (
                <button key={id} type="button" onClick={() => patch({ mode: id })} aria-pressed={settings.mode === id} className={segment(settings.mode === id)}>{label}</button>
              ))}
            </div>
            <div className="flex rounded-lg bg-muted p-0.5" role="group" aria-label="Sűrűség">
              {DENSITIES.map((d) => (
                <button key={d.id} type="button" onClick={() => patch({ density: d.id })} aria-pressed={settings.density === d.id} className={segment(settings.density === d.id)}>{d.label}</button>
              ))}
            </div>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" size="sm" className="h-9 gap-1.5"><Settings2 className="h-4 w-4" /> Beállítások</Button>
              </PopoverTrigger>
              <PopoverContent align="start" className="w-80 space-y-3">
                {([
                  ['grouped', 'Témánként csoportosítva', 'Kikapcsolva a feladatok összekeverednek.'],
                  ['withKey', 'Megoldókulcs a hátoldalon', 'Kétoldalas nyomtatásnál a lap hátuljára kerül.'],
                  ['variants', 'A és B változat', 'Ugyanazok a típusok más számokkal.'],
                ] as const).map(([key, label, hint]) => (
                  <label key={key} className="flex cursor-pointer items-center justify-between gap-3">
                    <span>
                      <span className="block text-sm font-medium">{label}</span>
                      <span className="block text-xs text-muted-foreground">{hint}</span>
                    </span>
                    <Switch checked={settings[key]} onCheckedChange={(v) => patch({ [key]: v })} />
                  </label>
                ))}
              </PopoverContent>
            </Popover>
            <div className="ml-auto flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => setSeed(newSeed())} disabled={!sheet} className="h-9 gap-1.5">
                <RefreshCw className="h-4 w-4" /> Új számok
              </Button>
              <Button size="sm" onClick={download} disabled={!sheet || exporting} className="h-9 gap-1.5">
                {exporting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />} PDF letöltése
              </Button>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2 border-b bg-muted/40 px-2.5 py-1.5">
            <div className="flex flex-wrap gap-1" role="tablist" aria-label="Oldalak">
              {tabs.map((label, i) => (
                <button
                  key={label} type="button" role="tab" aria-selected={pageIndex === i} onClick={() => setActivePage(i)}
                  className={cn('rounded-md px-2.5 py-1 text-sm font-medium', pageIndex === i ? 'bg-background shadow-sm' : 'text-muted-foreground hover:text-foreground')}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="ml-auto flex items-center gap-2 text-sm">
              {sheet && (
                <span>
                  <span className="font-semibold">{sheet.total} feladat</span>
                  <span className="text-muted-foreground"> · {doc!.pages.length} oldal</span>
                </span>
              )}
              <Button
                variant="ghost" size="icon" className="h-8 w-8" onClick={() => setZoomed((z) => !z)} disabled={!page}
                aria-label={zoomed ? 'Teljes lap' : 'Nagyítás'} title={zoomed ? 'Teljes lap' : 'Nagyítás'}
              >
                {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
              </Button>
            </div>
          </div>

          {overflow && settings.withKey && (
            <p className="shrink-0 border-b bg-amber-50 px-3 py-1.5 text-xs text-amber-700 dark:bg-amber-950/40 dark:text-amber-400">
              A feladatok nem férnek egy oldalra, így a megoldókulcs nem a hátoldalra kerül. Jelölj ki kevesebb típust, vagy válassz sűrűbb szedést.
            </p>
          )}

          <div ref={paneRef} className="min-h-0 flex-1 overflow-auto bg-muted/60">
            <div className="flex min-h-full items-start justify-center p-3">
              {fontError ? (
                <p className="rounded-xl border border-destructive/40 bg-card p-4 text-sm text-destructive">
                  Nem sikerült betölteni a betűkészletet. Frissítsd az oldalt, és próbáld újra.
                </p>
              ) : !measure ? (
                <p className="flex items-center gap-2 p-6 text-sm text-muted-foreground">
                  <Loader2 className="h-4 w-4 animate-spin" /> Előnézet előkészítése…
                </p>
              ) : !page ? (
                <p className="mt-10 rounded-xl border border-dashed bg-card p-10 text-center text-sm text-muted-foreground">
                  Még nincs kiválasztott feladattípus. Pipálj ki néhányat a bal oldalon.
                </p>
              ) : (
                <div style={{ width: pageWidth }} className="shrink-0">
                  <SvgPage page={page} label={tabs[pageIndex]} className="block h-auto w-full rounded-none bg-white shadow-lg ring-1 ring-black/10" />
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
