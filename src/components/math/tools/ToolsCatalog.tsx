import React, { useState, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { TOOL_CATEGORY_PARAM } from '@/data/navCatalog';
import {
  Search,
  Sparkles,
  GraduationCap,
  Calculator,
  Percent,
  Variable,
  Shapes,
  Scale,
  FileDown,
  X,
  Star,
  Plus,
  Coins,
  Pencil,
  Repeat,
  LayoutGrid,
  Puzzle,
  Target,
  Home,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  History
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ActivityPlaceholder } from '@/components/math/shared/ActivityPlaceholder';
import { SectionHeader } from '@/components/math/shared/SectionHeader';
import { toolFigure } from './ToolFigures';

export type ToolCategory =
  | 'sec-basics'
  | 'sec-fractions'
  | 'sec-algebra'
  | 'sec-geometry'
  | 'sec-measurements'
  | 'sec-creative'
  | 'sec-teacher';

export type GradeGroup = 'all' | 'primary' | 'middle' | 'high' | 'teacher';

export interface ToolItem {
  id: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
  /** Az indítókártya fejlécében megjelenő emoji. */
  emoji: string;
  category: ToolCategory;
  categoryName: string;
  /** Alszekció a kategórián belül (az indítókártyák csoportosítása). */
  group: string;
  accentGradient: string;
  iconBg: string;
  grades: string;
  gradeGroup: GradeGroup;
  tags: string[];
  badge?: string;
  isNew?: boolean;
  isFeatured?: boolean;
  isPdf?: boolean;
}

export const TOOLS_CATALOG_DATA: ToolItem[] = [
  // 1. SZÁMOK ÉS MŰVELETEK
  {
    id: 'number-line',
    title: 'Számegyenes',
    desc: 'Egész számok összeadása és kivonása interaktív ugrásokkal.',
    icon: <span className="text-xl font-bold">➖➕</span>,
    emoji: '🦘',
    category: 'sec-basics',
    categoryName: 'Számok és műveletek',
    group: 'Szemléltető eszközök',
    accentGradient: 'from-blue-500 to-indigo-600',
    iconBg: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
    grades: '1–8.',
    gradeGroup: 'primary',
    tags: ['Számegyenes', 'Negatív számok']
  },
  {
    id: 'debt-asset-model',
    title: 'Adósság-vagyon modell',
    desc: 'Egész számok piros-kék korongokkal és nullapárokkal.',
    icon: <span className="text-xl">🔴🔵</span>,
    emoji: '🔴🔵',
    category: 'sec-basics',
    categoryName: 'Számok és műveletek',
    group: 'Szemléltető eszközök',
    accentGradient: 'from-rose-500 to-red-600',
    iconBg: 'bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400',
    grades: '5–8.',
    gradeGroup: 'middle',
    tags: ['Nullapárok', 'Korongok'],
    badge: 'MODELL'
  },
  {
    id: 'manipulative-addition',
    title: 'Összeadás vizuálisan',
    desc: 'Helyiértékes összeadás Dienes-blokkokkal és átváltással.',
    icon: <Plus className="w-5 h-5" />,
    emoji: '➕',
    category: 'sec-basics',
    categoryName: 'Számok és műveletek',
    group: 'Szemléltető eszközök',
    accentGradient: 'from-emerald-500 to-teal-600',
    iconBg: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400',
    grades: '1–4.',
    gradeGroup: 'primary',
    tags: ['Dienes-blokkok', 'Átváltás']
  },
  {
    id: 'manipulative-division',
    title: 'Osztás vizuálisan',
    desc: 'Helyiérték-blokkok szétbontása és csoportosítása.',
    icon: <Calculator className="w-5 h-5" />,
    emoji: '➗',
    category: 'sec-basics',
    categoryName: 'Számok és műveletek',
    group: 'Szemléltető eszközök',
    accentGradient: 'from-cyan-500 to-blue-600',
    iconBg: 'bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-400',
    grades: '2–5.',
    gradeGroup: 'primary',
    tags: ['Maradékos osztás', 'Blokkok']
  },
  {
    id: 'decimal-fractions',
    title: 'Tizedestörtek korongokkal',
    desc: 'Tizedek és századok szemléltetése helyiérték-korongokkal.',
    icon: <span className="text-xl">🪙</span>,
    emoji: '🪙',
    category: 'sec-basics',
    categoryName: 'Számok és műveletek',
    group: 'Szemléltető eszközök',
    accentGradient: 'from-amber-500 to-yellow-600',
    iconBg: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400',
    grades: '5–6.',
    gradeGroup: 'middle',
    tags: ['Tizedestört', 'Pénzérmék']
  },
  {
    id: 'long-division',
    title: 'Írásbeli osztás',
    desc: 'Lépcsős osztás levezetése egy- és kétjegyű osztóval.',
    icon: <Calculator className="w-5 h-5" />,
    emoji: '✍️',
    category: 'sec-basics',
    categoryName: 'Számok és műveletek',
    group: 'Számolási eljárások',
    accentGradient: 'from-indigo-500 to-purple-600',
    iconBg: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400',
    grades: '3–6.',
    gradeGroup: 'middle',
    tags: ['Lépcsős osztás', 'Algoritmus']
  },
  {
    id: 'divisibility',
    title: 'Oszthatóság vizsgáló',
    desc: 'Számok oszthatósága 2-től 100-ig, szabálymagyarázattal.',
    icon: <Calculator className="w-5 h-5" />,
    emoji: '🧮',
    category: 'sec-basics',
    categoryName: 'Számok és műveletek',
    group: 'Számolási eljárások',
    accentGradient: 'from-teal-500 to-emerald-600',
    iconBg: 'bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-400',
    grades: '5–6.',
    gradeGroup: 'middle',
    tags: ['Oszthatóság', 'Prímszámok']
  },
  {
    id: 'decimal-shifter',
    title: 'Tizedesvessző-eltoló',
    desc: 'Szorzás és osztás 10, 100, 1000-rel interaktív húzással.',
    icon: <span className="text-xl">↔️</span>,
    emoji: '↔️',
    category: 'sec-basics',
    categoryName: 'Számok és műveletek',
    group: 'Számolási eljárások',
    accentGradient: 'from-blue-500 to-cyan-600',
    iconBg: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
    grades: '5–6.',
    gradeGroup: 'middle',
    tags: ['Tizedesvessző', 'Helyiérték']
  },

  // 2. TÖRTEK, SZÁZALÉK
  {
    id: 'fractions',
    title: 'Törtek Vizuális Műhelye',
    desc: 'Törtek kirakása kör- és téglalap-modellen, bővítés és összeadás.',
    icon: <Percent className="w-5 h-5" />,
    emoji: '🍕',
    category: 'sec-fractions',
    categoryName: 'Törtek, százalék',
    group: 'Törtek és százalék',
    accentGradient: 'from-orange-500 to-amber-600',
    iconBg: 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400',
    grades: '3–8.',
    gradeGroup: 'middle',
    tags: ['Tört kördiagram', 'Bővítés']
  },
  {
    id: 'percentages',
    title: 'Százalékszámítás Vizuálisan',
    desc: 'Alap, százalékláb és százalékérték vizuális arányosítása.',
    icon: <Percent className="w-5 h-5" />,
    emoji: '💯',
    category: 'sec-fractions',
    categoryName: 'Törtek, százalék',
    group: 'Törtek és százalék',
    accentGradient: 'from-pink-500 to-rose-600',
    iconBg: 'bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400',
    grades: '6–8.',
    gradeGroup: 'middle',
    tags: ['Százalék', 'Kördiagram']
  },

  // 3. ALGEBRA
  {
    id: 'algebra-cloud',
    title: 'Algebrai Felhők',
    desc: 'Modellezés gyümölcsöktől az algebráig, zárójelfelbontás.',
    icon: <span className="text-xl">☁️</span>,
    emoji: '☁️',
    category: 'sec-algebra',
    categoryName: 'Algebra',
    group: 'Kifejezések',
    accentGradient: 'from-indigo-600 to-violet-600',
    iconBg: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400',
    grades: '6–10.',
    gradeGroup: 'middle',
    tags: ['Zárójelfelbontás', 'Kiemelés'],
    badge: 'INTERAKTÍV'
  },
  {
    id: 'algebra',
    title: 'Algebrai Kifejezések Hub',
    desc: 'Polinomok, hatványozás és kifejezések összefoglalása.',
    icon: <Variable className="w-5 h-5" />,
    emoji: '🔣',
    category: 'sec-algebra',
    categoryName: 'Algebra',
    group: 'Kifejezések',
    accentGradient: 'from-purple-600 to-indigo-600',
    iconBg: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400',
    grades: '7–12.',
    gradeGroup: 'high',
    tags: ['Kifejezések', 'Polinomok']
  },
  {
    id: 'equation-solver',
    title: 'Egyenletmegoldó (Téglalapos)',
    desc: 'Elsőfokú egyenletek téglalap-alapú geometriai modellje.',
    icon: <Calculator className="w-5 h-5" />,
    emoji: '🧱',
    category: 'sec-algebra',
    categoryName: 'Algebra',
    group: 'Egyenletek',
    accentGradient: 'from-purple-500 to-pink-600',
    iconBg: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400',
    grades: '6–8.',
    gradeGroup: 'middle',
    tags: ['Egyenlet', 'Téglalap modell']
  },
  {
    id: 'equation-balance',
    title: 'Mérlegelv Egyenletmegoldó',
    desc: 'Egyenletmegoldás kétkarú mérleg egyensúlyi modellel.',
    icon: <Scale className="w-5 h-5" />,
    emoji: '⚖️',
    category: 'sec-algebra',
    categoryName: 'Algebra',
    group: 'Egyenletek',
    accentGradient: 'from-violet-500 to-purple-600',
    iconBg: 'bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-400',
    grades: '6–8.',
    gradeGroup: 'middle',
    tags: ['Mérlegelv', 'Egyensúly']
  },
  {
    id: 'scientific-calculator',
    title: 'Casio fx-82ES Számológép',
    desc: 'Kétsoros iskolai és érettségi számológép teljes billentyűzettel.',
    icon: <Calculator className="w-5 h-5" />,
    emoji: '📟',
    category: 'sec-algebra',
    categoryName: 'Algebra',
    group: 'Számológép',
    accentGradient: 'from-blue-600 to-indigo-700',
    iconBg: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400',
    grades: '5–12.',
    gradeGroup: 'high',
    tags: ['Casio', 'Érettségi'],
    badge: 'NÉPSZERŰ'
  },

  // 4. GEOMETRIA
  {
    id: 'geometry',
    title: 'Geometria Főműhely',
    desc: '2D alakzatok, terület–kerület, 3D testek és koordináták.',
    icon: <Shapes className="w-5 h-5" />,
    emoji: '🔷',
    category: 'sec-geometry',
    categoryName: 'Geometria',
    group: 'Alakzatok, terület, térfogat',
    accentGradient: 'from-emerald-500 to-teal-600',
    iconBg: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400',
    grades: '5–12.',
    gradeGroup: 'middle',
    tags: ['2D/3D', 'Koordináták']
  },
  {
    id: 'perimeter-area',
    title: 'Kerület és Terület Szemléltető',
    desc: 'Alakzatok kerülete és területe egységnégyzet rácson.',
    icon: <LayoutGrid className="w-5 h-5" />,
    emoji: '🟩',
    category: 'sec-geometry',
    categoryName: 'Geometria',
    group: 'Alakzatok, terület, térfogat',
    accentGradient: 'from-green-500 to-emerald-600',
    iconBg: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400',
    grades: '3–8.',
    gradeGroup: 'middle',
    tags: ['Egységnégyzet', 'Képletek']
  },
  {
    id: 'volume-surface',
    title: 'Térfogat és Felszín (3D)',
    desc: 'Kockák és hasábok síkhálóvá kiterítése és feltöltése.',
    icon: <span className="text-xl">📦</span>,
    emoji: '📦',
    category: 'sec-geometry',
    categoryName: 'Geometria',
    group: 'Alakzatok, terület, térfogat',
    accentGradient: 'from-blue-500 to-indigo-600',
    iconBg: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400',
    grades: '5–8.',
    gradeGroup: 'middle',
    tags: ['3D Testek', 'Hálózat']
  },
  {
    id: 'construction',
    title: 'Alapszerkesztések Körzővel',
    desc: 'Szakaszfelező, szögfelező és háromszögszerkesztés.',
    icon: <Pencil className="w-5 h-5" />,
    emoji: '✏️',
    category: 'sec-geometry',
    categoryName: 'Geometria',
    group: 'Szerkesztés',
    accentGradient: 'from-teal-500 to-cyan-600',
    iconBg: 'bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-400',
    grades: '5–8.',
    gradeGroup: 'middle',
    tags: ['Körző', 'Szerkesztés']
  },
  {
    id: 'symmetry-construction',
    title: 'Szimmetria Szerkesztő',
    desc: 'Tengelyes és középpontos tükrözés felépítése pontról pontra.',
    icon: <Repeat className="w-5 h-5" />,
    emoji: '🦋',
    category: 'sec-geometry',
    categoryName: 'Geometria',
    group: 'Szerkesztés',
    accentGradient: 'from-cyan-500 to-blue-600',
    iconBg: 'bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-400',
    grades: '5–8.',
    gradeGroup: 'middle',
    tags: ['Tükrözés', 'Tengelyes']
  },

  // 5. MÉRÉS, PÉNZ, IDŐ
  {
    id: 'unit-converter',
    title: 'Hosszúság Átváltó',
    desc: 'Mértékegységek (m, dm, cm, mm) arányos skálán.',
    icon: <Scale className="w-5 h-5" />,
    emoji: '📏',
    category: 'sec-measurements',
    categoryName: 'Mérés, pénz, idő',
    group: 'Mértékegységek',
    accentGradient: 'from-teal-500 to-emerald-600',
    iconBg: 'bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-400',
    grades: '2–6.',
    gradeGroup: 'primary',
    tags: ['Hosszúság', 'Vonalzó']
  },
  {
    id: 'capacity-converter',
    title: 'Űrmérték Átváltó',
    desc: 'Folyadékok áttöltése és szintezése mérőhengerekbe.',
    icon: <span className="text-xl">🚰</span>,
    emoji: '🚰',
    category: 'sec-measurements',
    categoryName: 'Mérés, pénz, idő',
    group: 'Mértékegységek',
    accentGradient: 'from-cyan-500 to-blue-600',
    iconBg: 'bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-400',
    grades: '2–6.',
    gradeGroup: 'primary',
    tags: ['Űrmérték', 'Mérőpohár']
  },
  {
    id: 'analog-clock',
    title: 'Számlapos Óra',
    desc: 'Időpontok beállítása és leolvasása analóg óralapon.',
    icon: <span className="text-xl">⏰</span>,
    emoji: '⏰',
    category: 'sec-measurements',
    categoryName: 'Mérés, pénz, idő',
    group: 'Idő és pénz',
    accentGradient: 'from-amber-500 to-orange-600',
    iconBg: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400',
    grades: '1–4.',
    gradeGroup: 'primary',
    tags: ['Óralap', 'Idő leolvasás']
  },
  {
    id: 'money-calculation',
    title: 'Pénztár & Visszajáró',
    desc: 'Forint érmék, bankjegyek kezelése és visszajáró számolása.',
    icon: <Coins className="w-5 h-5" />,
    emoji: '💰',
    category: 'sec-measurements',
    categoryName: 'Mérés, pénz, idő',
    group: 'Idő és pénz',
    accentGradient: 'from-yellow-500 to-amber-600',
    iconBg: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400',
    grades: '1–4.',
    gradeGroup: 'primary',
    tags: ['Forint', 'Pénztár']
  },

  // 6. NYOMTATHATÓ PDF-KÉSZÍTŐK
  {
    id: 'idokitolto',
    title: 'Időkitöltő feladatlap',
    desc: 'Rövid gyakorlófeladatok egy fekvő A4-es lapra, megoldókulccsal a hátoldalon.',
    icon: <span className="text-xl">⏱️</span>,
    emoji: '⏱️',
    category: 'sec-creative',
    categoryName: 'PDF-készítők',
    group: 'Feladatlapok',
    accentGradient: 'from-emerald-500 to-teal-600',
    iconBg: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400',
    grades: 'Tanári',
    gradeGroup: 'teacher',
    tags: ['PDF', 'Feladatlap', 'Gyakorlás'],
    isPdf: true,
    isNew: true,
    badge: 'PDF'
  },
  {
    id: 'matching-creator',
    title: 'Párosító Készítő',
    desc: 'Koordinátás vagy feladatlapos párosító feladat PDF-ben.',
    icon: <Puzzle className="w-5 h-5" />,
    emoji: '🔗',
    category: 'sec-creative',
    categoryName: 'PDF-készítők',
    group: 'Feladatlapok',
    accentGradient: 'from-blue-500 to-cyan-600',
    iconBg: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400',
    grades: 'Tanári',
    gradeGroup: 'teacher',
    tags: ['PDF', 'Párosító'],
    isPdf: true,
    badge: 'PDF'
  },
  {
    id: 'toto-maker',
    title: '13+1 Totó Készítő',
    desc: '13+1 kérdéses szavazólap készítése egyedi kulcsszóval.',
    icon: <span className="text-xl">🏆</span>,
    emoji: '🏆',
    category: 'sec-creative',
    categoryName: 'PDF-készítők',
    group: 'Feladatlapok',
    accentGradient: 'from-amber-500 to-orange-600',
    iconBg: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400',
    grades: 'Tanári',
    gradeGroup: 'teacher',
    tags: ['PDF', 'Totó'],
    isPdf: true,
    badge: 'PDF'
  },
  {
    id: 'puzzle-maker',
    title: 'Keresztrejtvény Készítő',
    desc: 'Matekos keresztrejtvény generálás nyomtatható PDF-ben.',
    icon: <span className="text-xl">🧩</span>,
    emoji: '🧩',
    category: 'sec-creative',
    categoryName: 'PDF-készítők',
    group: 'Rejtvények',
    accentGradient: 'from-violet-500 to-purple-600',
    iconBg: 'bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-400',
    grades: 'Tanári',
    gradeGroup: 'teacher',
    tags: ['PDF', 'Nyomtatható'],
    isPdf: true,
    badge: 'PDF'
  },
  {
    id: 'word-search',
    title: 'Szókereső Készítő',
    desc: 'Matematikai szókereső háló megoldókulccsal és PDF exporttal.',
    icon: <span className="text-xl">🔎</span>,
    emoji: '🔎',
    category: 'sec-creative',
    categoryName: 'PDF-készítők',
    group: 'Rejtvények',
    accentGradient: 'from-indigo-500 to-blue-600',
    iconBg: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400',
    grades: 'Tanári',
    gradeGroup: 'teacher',
    tags: ['PDF', 'Szókereső'],
    isPdf: true,
    badge: 'PDF'
  },
  {
    id: 'sudoku-generator',
    title: 'Sudoku Nyomtató',
    desc: 'Egyedi Sudoku feladványok generálása nyomtatásra készen.',
    icon: <Calculator className="w-5 h-5" />,
    emoji: '🔢',
    category: 'sec-creative',
    categoryName: 'PDF-készítők',
    group: 'Rejtvények',
    accentGradient: 'from-cyan-500 to-teal-600',
    iconBg: 'bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-400',
    grades: 'Mindenki',
    gradeGroup: 'all',
    tags: ['PDF', 'Sudoku'],
    isPdf: true,
    badge: 'PDF'
  },

  // 7. TANÁRI ESZKÖZÖK
  {
    id: 'student-feedback',
    title: 'Diák Visszajelző Rendszer',
    desc: 'Óra végi céltábla értékelés és 16 kérdéses felmérés PDF jelentéssel.',
    icon: <Target className="w-5 h-5" />,
    emoji: '🎯',
    category: 'sec-teacher',
    categoryName: 'Tanári eszközök',
    group: 'Órai eszközök',
    accentGradient: 'from-rose-500 to-red-600',
    iconBg: 'bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400',
    grades: 'Tanári',
    gradeGroup: 'teacher',
    tags: ['Céltábla', 'PDF Jelentés'],
    badge: 'ÚJ',
    isNew: true,
    isPdf: true
  },
  {
    id: 'smart-whiteboard',
    title: 'AI Interaktív Okostábla',
    desc: 'Tantermi tábla automata alakzatfelismeréssel és függvényrajzolóval.',
    icon: <span className="text-xl">🪄</span>,
    emoji: '🪄',
    category: 'sec-teacher',
    categoryName: 'Tanári eszközök',
    group: 'Órai eszközök',
    accentGradient: 'from-purple-600 to-pink-600',
    iconBg: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400',
    grades: 'Tanári',
    gradeGroup: 'teacher',
    tags: ['AI Felismerés', 'Okostábla'],
    badge: 'AI'
  }
];

interface CategoryConfig {
  id: ToolCategory | 'all';
  label: string;
  icon: React.ReactNode;
  emoji: string;
  description: string;
  /** A tanároknak szóló csoportok vonallal elválasztva kerülnek a menü aljára. */
  teacherOnly?: boolean;
  count: number;
}

const countOf = (id: ToolCategory) => TOOLS_CATALOG_DATA.filter(t => t.category === id).length;

export const CATEGORIES_CONFIG: CategoryConfig[] = [
  { id: 'all', label: 'Összes', icon: <Sparkles className="w-3.5 h-3.5" />, emoji: '✨', description: 'Interaktív szemléltető eszközök és nyomtatható PDF-készítők egy helyen.', count: TOOLS_CATALOG_DATA.length },
  { id: 'sec-basics', label: 'Számok és műveletek', icon: <Calculator className="w-3.5 h-3.5" />, emoji: '🧮', description: 'Számegyenes, Dienes-blokkok, írásbeli osztás, oszthatóság és tizedestörtek.', count: countOf('sec-basics') },
  { id: 'sec-fractions', label: 'Törtek, százalék', icon: <Percent className="w-3.5 h-3.5" />, emoji: '🍕', description: 'Törtek kirakása, bővítése, összeadása és a százalékszámítás modellje.', count: countOf('sec-fractions') },
  { id: 'sec-algebra', label: 'Algebra', icon: <Variable className="w-3.5 h-3.5" />, emoji: '🔣', description: 'Kifejezések, zárójelfelbontás, egyenletmodellek és iskolai számológép.', count: countOf('sec-algebra') },
  { id: 'sec-geometry', label: 'Geometria', icon: <Shapes className="w-3.5 h-3.5" />, emoji: '🔷', description: 'Alakzatok, kerület, terület, térfogat, szerkesztés és tükrözés.', count: countOf('sec-geometry') },
  { id: 'sec-measurements', label: 'Mérés, pénz, idő', icon: <Scale className="w-3.5 h-3.5" />, emoji: '📏', description: 'Mértékegységek átváltása, óraleolvasás és számolás forinttal.', count: countOf('sec-measurements') },
  { id: 'sec-creative', label: 'PDF-készítők', icon: <FileDown className="w-3.5 h-3.5" />, emoji: '🖨️', description: 'Nyomtatható feladatlapok és rejtvények megoldókulccsal.', teacherOnly: true, count: countOf('sec-creative') },
  { id: 'sec-teacher', label: 'Tanári eszközök', icon: <GraduationCap className="w-3.5 h-3.5" />, emoji: '🎓', description: 'Órai értékelés, visszajelzés és interaktív tábla.', teacherOnly: true, count: countOf('sec-teacher') },
];

export const GRADE_FILTER_OPTIONS: { id: GradeGroup; label: string }[] = [
  { id: 'all', label: 'Mind' },
  { id: 'primary', label: '1–4.' },
  { id: 'middle', label: '5–8.' },
  { id: 'high', label: '9–12.' },
  { id: 'teacher', label: 'Tanári' },
];

/** Régi, megszűnt kategória-azonosítók (könyvjelzők, régi linkek). */
const LEGACY_CATEGORY_ALIASES: Record<string, ToolCategory> = {
  'sec-measuring-instruments': 'sec-measurements',
};

const FAVORITES_KEY = 'diakzona_fav_tools';
const RECENT_KEY = 'diakzona_recent_tools';
const RECENT_LIMIT = 6;
const DEFAULT_FAVORITES = ['student-feedback', 'smart-whiteboard', 'scientific-calculator'];

type SpecialView = 'favorites' | 'recent';
type HubSelection = ToolCategory | 'all' | SpecialView;

const SPECIAL_PARAM: Record<SpecialView, string> = { favorites: 'kedvencek', recent: 'legutobb' };

function parseSelection(raw: string | null): HubSelection {
  if (!raw) return 'all';
  if (raw === SPECIAL_PARAM.favorites) return 'favorites';
  if (raw === SPECIAL_PARAM.recent) return 'recent';
  if (LEGACY_CATEGORY_ALIASES[raw]) return LEGACY_CATEGORY_ALIASES[raw];
  if (CATEGORIES_CONFIG.some(c => c.id === raw)) return raw as ToolCategory;
  return 'all';
}

function readList(key: string, fallback: string[]): string[] {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function writeList(key: string, value: string[]) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // a böngésző tilthatja a localStorage-t – ilyenkor csak nem jegyezzük meg
  }
}

const SUPPORTED_CARD_COLORS = ['blue', 'purple', 'emerald', 'amber', 'indigo', 'violet', 'rose', 'teal', 'red', 'green', 'sky', 'pink', 'cyan', 'orange', 'lime'];

/** Az indítókártya színe az eszköz eddigi színátmenetéből (from-blue-500 → blue). */
function cardColor(tool: ToolItem): string {
  const base = tool.accentGradient.match(/from-([a-z]+)-/)?.[1] ?? 'slate';
  if (base === 'yellow') return 'amber';
  return SUPPORTED_CARD_COLORS.includes(base) ? base : 'slate';
}

function cardType(tool: ToolItem): string {
  if (tool.category === 'sec-teacher') return 'Tanári';
  if (tool.category === 'sec-creative') return 'PDF';
  return 'Eszköz';
}

function cardTag(tool: ToolItem): string {
  return /^\d/.test(tool.grades) ? `${tool.grades} o.` : tool.grades;
}

const SECTION_COLORS = ['blue', 'emerald', 'amber', 'indigo', 'violet', 'rose', 'teal', 'red'];

function matchesGrade(tool: ToolItem, grade: GradeGroup): boolean {
  if (grade === 'all') return true;
  if (grade === 'teacher') return tool.gradeGroup === 'teacher';
  return tool.gradeGroup === grade || tool.gradeGroup === 'all';
}

function matchesQuery(tool: ToolItem, q: string): boolean {
  if (!q) return true;
  return (
    tool.title.toLowerCase().includes(q) ||
    tool.desc.toLowerCase().includes(q) ||
    tool.categoryName.toLowerCase().includes(q) ||
    tool.tags.some(tag => tag.toLowerCase().includes(q))
  );
}

interface Section {
  key: string;
  title: string;
  subtitle?: string;
  tools: ToolItem[];
}

interface ToolsCatalogProps {
  onSelectTool: (toolId: string) => void;
}

export function ToolsCatalog({ onSelectTool }: ToolsCatalogProps) {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const selection = parseSelection(searchParams.get(TOOL_CATEGORY_PARAM));

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGrade, setSelectedGrade] = useState<GradeGroup>('all');
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [favorites, setFavorites] = useState<string[]>(() => readList(FAVORITES_KEY, DEFAULT_FAVORITES));
  const [recent] = useState<string[]>(() => readList(RECENT_KEY, []));

  const select = (next: HubSelection) => {
    setSearchQuery('');
    setIsMobileMenuOpen(false);
    const params = new URLSearchParams(searchParams);
    if (next === 'all') params.delete(TOOL_CATEGORY_PARAM);
    else params.set(TOOL_CATEGORY_PARAM, next === 'favorites' || next === 'recent' ? SPECIAL_PARAM[next] : next);
    setSearchParams(params);
  };

  const openTool = (toolId: string) => {
    writeList(RECENT_KEY, [toolId, ...recent.filter(id => id !== toolId)].slice(0, RECENT_LIMIT));
    onSelectTool(toolId);
  };

  const toggleFavorite = (toolId: string) => {
    setFavorites(prev => {
      const updated = prev.includes(toolId) ? prev.filter(id => id !== toolId) : [...prev, toolId];
      writeList(FAVORITES_KEY, updated);
      return updated;
    });
  };

  const byIds = (ids: string[]) =>
    ids.map(id => TOOLS_CATALOG_DATA.find(t => t.id === id)).filter((t): t is ToolItem => Boolean(t));

  const q = searchQuery.toLowerCase().trim();

  const sections: Section[] = useMemo(() => {
    const keep = (tools: ToolItem[]) => tools.filter(t => matchesGrade(t, selectedGrade));

    if (q) {
      return [{ key: 'search', title: 'Találatok', subtitle: `Keresés: „${searchQuery.trim()}”`, tools: keep(TOOLS_CATALOG_DATA.filter(t => matchesQuery(t, q))) }];
    }
    if (selection === 'favorites') {
      return [{ key: 'favorites', title: 'Kedvenc eszközeim', subtitle: 'A kártyák sarkában lévő csillaggal adhatsz hozzá vagy vehetsz el.', tools: keep(byIds(favorites)) }];
    }
    if (selection === 'recent') {
      return [{ key: 'recent', title: 'Legutóbb használt eszközök', tools: keep(byIds(recent)) }];
    }
    if (selection === 'all') {
      const list: Section[] = [];
      const recentTools = keep(byIds(recent));
      if (recentTools.length > 0) list.push({ key: 'recent', title: 'Legutóbb használt', tools: recentTools });
      for (const cat of CATEGORIES_CONFIG) {
        if (cat.id === 'all') continue;
        list.push({ key: cat.id, title: cat.label, subtitle: cat.description, tools: keep(TOOLS_CATALOG_DATA.filter(t => t.category === cat.id)) });
      }
      return list.filter(s => s.tools.length > 0);
    }
    const inCategory = TOOLS_CATALOG_DATA.filter(t => t.category === selection);
    const groups = Array.from(new Set(inCategory.map(t => t.group)));
    return groups
      .map(g => ({ key: g, title: g, tools: keep(inCategory.filter(t => t.group === g)) }))
      .filter(s => s.tools.length > 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, selection, selectedGrade, favorites, recent]);

  const activeCategory = CATEGORIES_CONFIG.find(c => c.id === selection);
  const header = q
    ? { emoji: '🔍', title: 'Keresés az eszközök között', description: 'Cím, leírás, kategória vagy kulcsszó alapján.' }
    : selection === 'favorites'
      ? { emoji: '⭐', title: 'Kedvencek', description: 'Az általad megjelölt eszközök ezen a gépen.' }
      : selection === 'recent'
        ? { emoji: '🕘', title: 'Legutóbb használt', description: `Az utoljára megnyitott ${RECENT_LIMIT} eszköz ezen a gépen.` }
        : selection === 'all'
          ? { emoji: '🧰', title: 'Matematikai Eszköztár', description: activeCategory?.description ?? '' }
          : { emoji: activeCategory?.emoji ?? '🧰', title: activeCategory?.label ?? '', description: activeCategory?.description ?? '' };
  const shownCount = sections.reduce((n, s) => n + s.tools.length, 0)
    - (selection === 'all' && !q && sections[0]?.key === 'recent' ? sections[0].tools.length : 0);

  const sidebarItems: { id: HubSelection; label: string; icon: React.ReactNode; count: number; divider?: boolean }[] = [
    { id: 'all', label: 'Összes eszköz', icon: <Sparkles className="w-4 h-4" />, count: TOOLS_CATALOG_DATA.length },
    { id: 'favorites', label: 'Kedvencek', icon: <Star className="w-4 h-4" />, count: byIds(favorites).length },
    { id: 'recent', label: 'Legutóbb használt', icon: <History className="w-4 h-4" />, count: byIds(recent).length },
    ...CATEGORIES_CONFIG.filter(c => c.id !== 'all').map((c, i, arr) => ({
      id: c.id as HubSelection,
      label: c.label,
      icon: <span className="text-base leading-none">{c.emoji}</span>,
      count: c.count,
      divider: i === 0 || (c.teacherOnly && !arr[i - 1]?.teacherOnly),
    })),
  ];

  const renderNav = (collapsed: boolean, mobile: boolean) => (
    <nav className={cn('space-y-1', mobile ? 'space-y-1.5' : '')}>
      {sidebarItems.map(item => {
        const isActive = !q && selection === item.id;
        return (
          <React.Fragment key={item.id}>
            {item.divider && <div className="my-2.5 border-t border-slate-100 dark:border-slate-800" />}
            <button
              onClick={() => select(item.id)}
              title={collapsed ? item.label : undefined}
              className={cn(
                'w-full text-left rounded-xl transition-all text-xs flex items-center gap-2.5 group',
                mobile ? 'p-3 rounded-2xl' : 'p-2.5',
                collapsed && 'justify-center',
                isActive
                  ? 'bg-purple-600 text-white font-black shadow-md shadow-purple-100 dark:shadow-none'
                  : cn('text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 font-bold', mobile && 'bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700')
              )}
            >
              <span className={cn('shrink-0 flex items-center justify-center w-5', isActive ? 'text-white' : 'text-purple-600 dark:text-purple-300')}>{item.icon}</span>
              {!collapsed && (
                <>
                  <span className="flex-1 truncate">{item.label}</span>
                  <span className={cn(
                    'text-[10px] font-black px-1.5 py-0.5 rounded-full tabular-nums',
                    isActive ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                  )}>
                    {item.count}
                  </span>
                </>
              )}
            </button>
          </React.Fragment>
        );
      })}
    </nav>
  );

  const searchBox = (
    <div className="relative">
      <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Eszköz keresése…"
        className="w-full pl-8 pr-7 py-2 text-xs bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:border-purple-500 text-slate-800 dark:text-slate-100 transition-colors"
      />
      {searchQuery && (
        <button
          onClick={() => setSearchQuery('')}
          title="Keresés törlése"
          className="absolute right-2 top-1/2 -translate-y-1/2 p-0.5 text-slate-400 hover:text-slate-600 rounded"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );

  return (
    <div className="flex flex-col lg:flex-row h-full w-full bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 overflow-hidden animate-slide-up relative text-left">
      {/* Bal oldali menü (asztali) */}
      <aside className={cn(
        'hidden lg:flex bg-white dark:bg-slate-900 border-r border-slate-200/80 dark:border-slate-800 flex-col transition-all duration-300 relative z-20 shrink-0',
        isCollapsed ? 'w-16' : 'w-64'
      )}>
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          title={isCollapsed ? 'Menü kinyitása' : 'Menü összecsukása'}
          className="absolute top-4 -right-3 bg-purple-600 hover:bg-purple-500 text-white rounded-full p-1 shadow-md hover:scale-110 transition-all z-30"
        >
          {isCollapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
        </button>

        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          {!isCollapsed && (
            <span className="font-display font-black text-sm tracking-wider uppercase text-purple-700 dark:text-purple-300">Eszköztár</span>
          )}
          <button
            onClick={() => navigate('/')}
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors ml-auto"
            title="Főoldal"
          >
            <Home className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-3 scrollbar-thin scrollbar-thumb-slate-200 scrollbar-track-transparent">
          {!isCollapsed && searchBox}
          {renderNav(isCollapsed, false)}
        </div>
      </aside>

      {/* Mobil: alsó fiók */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-black/45 z-40 lg:hidden" onClick={() => setIsMobileMenuOpen(false)} />
      )}
      {!isMobileMenuOpen && (
        <button
          onClick={() => setIsMobileMenuOpen(true)}
          className="fixed bottom-0 left-1/2 -translate-x-1/2 z-50 lg:hidden h-9 w-fit px-4 bg-purple-600 text-white rounded-t-2xl shadow-[0_-4px_15px_rgba(147,51,234,0.35)] flex items-center justify-center gap-1.5 active:scale-95"
        >
          <ChevronUp className="w-4 h-4" />
          <span className="font-extrabold text-[11px] tracking-wider uppercase">Kategóriák</span>
        </button>
      )}
      <div
        className={cn(
          'fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-white dark:bg-slate-900 rounded-t-3xl shadow-[0_-8px_30px_rgba(0,0,0,0.15)] border-t border-slate-200/80 dark:border-slate-800 transition-transform duration-300 ease-in-out',
          isMobileMenuOpen ? 'translate-y-0' : 'translate-y-full'
        )}
        style={{ maxHeight: '75vh' }}
      >
        <button
          onClick={() => setIsMobileMenuOpen(false)}
          className="w-full h-12 flex items-center justify-between px-5 bg-slate-50 dark:bg-slate-800 border-b border-slate-200/60 dark:border-slate-700 rounded-t-3xl"
        >
          <span className="font-display font-black text-xs tracking-wider uppercase text-purple-800 dark:text-purple-300">Kategóriák</span>
          <span className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider">
            Bezárás <ChevronDown className="w-4 h-4 text-purple-600" />
          </span>
        </button>
        <div className="overflow-y-auto p-4 space-y-3" style={{ maxHeight: 'calc(75vh - 3rem)' }}>
          {searchBox}
          {renderNav(false, true)}
        </div>
      </div>

      {/* Jobb oldali tartalom */}
      <main className="flex-1 bg-slate-50/30 dark:bg-slate-950 p-4 sm:p-6 md:p-8 pb-16 lg:pb-8 overflow-y-auto h-full scrollbar-thin scrollbar-thumb-slate-200 scrollbar-track-transparent">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Fejléckártya */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-5 sm:p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-sm">
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-2xl">{header.emoji}</span>
                <h1 className="font-display text-xl md:text-2xl font-black text-slate-800 dark:text-slate-100">{header.title}</h1>
                <span className="text-[11px] font-black px-2 py-0.5 rounded-full bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300 tabular-nums">
                  {shownCount} eszköz
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">{header.description}</p>
            </div>
            <div className="flex items-center gap-1 bg-slate-50 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 rounded-xl p-0.5 shrink-0">
              <span className="text-[10px] font-bold text-slate-400 px-1.5">Korosztály:</span>
              {GRADE_FILTER_OPTIONS.map(g => (
                <button
                  key={g.id}
                  onClick={() => setSelectedGrade(g.id)}
                  className={cn(
                    'px-2 py-0.5 rounded-lg text-[11px] font-semibold transition-all',
                    selectedGrade === g.id
                      ? 'bg-purple-600 text-white font-bold shadow-xs'
                      : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                  )}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>

          {/* Szekciók indítókártyákkal */}
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-5 sm:p-6 shadow-sm">
            {sections.length === 0 ? (
              <EmptyState
                selection={q ? 'search' : selection}
                onReset={() => { setSearchQuery(''); setSelectedGrade('all'); select('all'); }}
              />
            ) : (
              <div className="flex flex-col gap-10 py-2">
                {sections.map((section, i) => (
                  <section key={section.key}>
                    <SectionHeader
                      number={i + 1}
                      title={section.title}
                      subtitle={section.subtitle}
                      color={SECTION_COLORS[i % SECTION_COLORS.length]}
                    />
                    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4">
                      {section.tools.map(tool => (
                        <ToolLauncher
                          key={`${section.key}-${tool.id}`}
                          tool={tool}
                          isFavorite={favorites.includes(tool.id)}
                          onToggleFavorite={() => toggleFavorite(tool.id)}
                          onOpen={() => openTool(tool.id)}
                        />
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

interface ToolLauncherProps {
  tool: ToolItem;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onOpen: () => void;
}

/** Az évfolyamoknál használt indítókártya, a sarkában kedvenc csillaggal. */
function ToolLauncher({ tool, isFavorite, onToggleFavorite, onOpen }: ToolLauncherProps) {
  return (
    <div className="relative h-full">
      <ActivityPlaceholder
        title={tool.title}
        subtitle={tool.desc}
        subtitleLines={2}
        type={cardType(tool)}
        emoji={tool.emoji}
        figure={toolFigure(tool.id)}
        icon={tool.icon}
        color={cardColor(tool)}
        tag={cardTag(tool)}
        onClick={onOpen}
      />
      <button
        type="button"
        onClick={onToggleFavorite}
        title={isFavorite ? 'Eltávolítás a kedvencek közül' : 'Hozzáadás a kedvencekhez'}
        aria-pressed={isFavorite}
        className="absolute top-2 left-2 z-20 p-1 rounded-full bg-white/90 dark:bg-slate-900/90 shadow-sm hover:scale-110 transition-transform"
      >
        <Star className={cn('w-3.5 h-3.5', isFavorite ? 'fill-amber-400 text-amber-400' : 'text-slate-400')} />
      </button>
    </div>
  );
}

function EmptyState({ selection, onReset }: { selection: HubSelection | 'search'; onReset: () => void }) {
  const text =
    selection === 'favorites'
      ? { emoji: '⭐', title: 'Még nincs kedvenc eszközöd', body: 'Egy eszköz kártyáján a bal felső csillagra kattintva teheted ide.' }
      : selection === 'recent'
        ? { emoji: '🕘', title: 'Még nem nyitottál meg eszközt', body: 'Az utoljára használt eszközök itt jelennek meg.' }
        : { emoji: '🔍', title: 'Nincs találat', body: 'Próbálj más keresőszót, vagy állítsd a korosztályt „Mind”-re.' };
  return (
    <div className="text-center py-12 px-4 space-y-2">
      <div className="text-3xl">{text.emoji}</div>
      <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">{text.title}</h3>
      <p className="text-xs text-slate-500">{text.body}</p>
      <button
        onClick={onReset}
        className="mt-2 px-3.5 py-1.5 rounded-xl bg-purple-600 text-white font-bold text-xs shadow-xs hover:bg-purple-500 transition-all"
      >
        Összes eszköz mutatása
      </button>
    </div>
  );
}
