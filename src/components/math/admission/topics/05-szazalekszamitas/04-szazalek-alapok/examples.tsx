import type { ExamType, LessonBlock } from '../../../types';
import {
  BenchmarkPercentCards,
  PercentBarModel,
  PercentHundredGrid,
  PercentTriangleDiagram,
} from './figures';

// Szintek (ez az altéma a 6. és a 8. osztályos felvételin szerepel)
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

/**
 * 5.4 A százalék: százalékérték, alap, százalékláb – KIDOLGOZOTT FELADATOK.
 * A `basedOn` mezők karakterre pontosan a `theory.tsx` egy-egy látható szakaszcímére hivatkoznak.
 */
export const szazalekAlapokExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályos felvételin a százalékos feladatok jellemzően **fejszámolással (nevezetes százalékokkal)** vagy **$1\\%$-ra következtetéssel** oldhatók meg. Mindig tisztázd első lépésként, **mi a $100\\%$** (a teljes egész), és figyelj rá, hogy a $100\\%$-ra kiegészített másik részt kérdezi-e a szöveg!`,
    typicalTasks: [
      'Mennyi $200$-nak a $10\\%$-a, illetve $80$-nak a $25\\%$-a? Fejszámolás nevezetes törtekkel ($\\frac{1}{10}$, $\\frac{1}{4}$, $\\frac{1}{2}$).',
      'Egy $600$ fős iskolában a tanulók $45\\%$-a fiú. Hány lány jár az iskolába?',
      'Egy könyv $30\\%$-a $45$ oldal. Hány oldalas a teljes könyv?',
    ],
  },
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos központi felvételin a százalékszámítás mindhárom alaptípusa előkerül az **1. feladat** átváltásaiban és a **6. feladat** szöveges helyzeteiben (*„Írd le a számolás menetét!”*). Biztosan kezelned kell a **tizedes tört ↔ tört ↔ százalék** oda-vissza váltást ($12{,}5\\%$, $150\\%$, $0{,}4\\%$), a **szorzó-módszert** ($P = A \\cdot \\frac{p}{100}$) és a két különböző alap összehasonlítását.`,
    typicalTasks: [
      'Átváltások: $12{,}5\\% = \\frac{1}{8} = 0{,}125$; $150\\% = 1{,}5$; $0{,}4\\% = 0{,}004$.',
      'Egy $400\\text{ g}$-os oldatban $50\\text{ g}$ só van. Hány százalékos az oldat?',
      'Mennyi $a$, ha $a$-nak a $15\\%$-a egyenlő $90$-nek a $20\\%$-ával? A $300$ $120\\%$-a hány százaléka a $450$-nek?',
    ],
  },

  // ── Alapfeladatok (difficulty: 1) ──────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Fejszámolás nevezetes százalékokkal és építőkockákkal',
    difficulty: 1,
    basedOn: 'Mi a százalék? Századrész és nevezetes százalékok',
    problem: `Számítsd ki fejben a következő értékeket:
a) Mennyi $200$-nak a $10\\%$-a?
b) Mennyi $80$-nak a $25\\%$-a?
c) Mennyi $320\\text{ Ft}$-nak a $75\\%$-a?
d) Mennyi $400$-nak a $35\\%$-a ($10\\%$-os és $5\\%$-os építőkockákkal)?`,
    figure: <BenchmarkPercentCards />,
    steps: [
      { text: `**a)** A $10\\%$ pontosan az egész $\\frac{1}{10}$ része: $200 : 10 = 20$.` },
      { text: `**b)** A $25\\%$ a negyede ($\\frac{1}{4}$): $80 : 4 = 20$.` },
      { text: `**c)** A $75\\%$ a háromnegyede ($\\frac{3}{4}$). Először $1$ negyed ($25\\%$): $320 : 4 = 80\\text{ Ft}$, majd ennek a $3$-szorosa: $3 \\cdot 80 = 240\\text{ Ft}$.` },
      { text: `**d)** Rakjuk össze $10\\%$-okból és $5\\%$-ból: $10\\% = 400 : 10 = 40$, így $30\\% = 3 \\cdot 40 = 120$. Az $5\\%$ a $10\\%$ fele ($20$). Összesen: $120 + 20 = 140$.` },
    ],
    answer: `a) $20$; b) $20$; c) $240\\text{ Ft}$; d) $140$.`,
  },
  {
    type: 'example',
    title: 'A három alaptípus 1%-ra következtetéssel',
    difficulty: 1,
    levels: HATODIK,
    basedOn: 'A három alaptípus megoldása következtetéssel',
    problem: `Oldd meg az alábbi három alapkérdést következtetéssel!
a) Mennyi $300\\text{ Ft}$-nak a $14\\%$-a? *(százalékérték)*
b) Hány százaléka a $4$-es a $20$-nak? *(százalékláb)*
c) Melyik számnak a $25\\%$-a a $18$? *(százalékalap)*`,
    figure: <PercentBarModel baseValue={300} partValue={42} percent={14} unit="Ft" unknown="part" title="a) Mennyi 300 Ft-nak a 14%-a?" />,
    steps: [
      { text: `**a) Százalékérték:** a $100\\%$ értéke $300\\text{ Ft}$. Ekkor $1\\% = 300 : 100 = 3\\text{ Ft}$. A $14\\%$ értéke: $14 \\cdot 3 = 42\\text{ Ft}$.` },
      { text: `**b) Százalékláb:** az egész (alap) a $20$, a rész a $4$. Törtként: $\\frac{4}{20} = \\frac{1}{5}$. Bővítsük $100$-adra: $\\frac{1 \\cdot 20}{5 \\cdot 20} = \\frac{20}{100} = 20\\%$.` },
      { text: `**c) Százalékalap:** a $25\\%$ pontosan a szám negyede ($\\frac{1}{4}$). Ha egy negyed $18$, akkor a teljes egész ($100\\%$) négy negyed: $4 \\cdot 18 = 72$. *(Ellenőrzés: $72 : 4 = 18$.)*` },
    ],
    answer: `a) $42\\text{ Ft}$; b) $20\\%$; c) $72$.`,
  },
  {
    type: 'example',
    title: 'Gyors átváltás százalék, tört és tizedes tört között',
    difficulty: 1,
    levels: NYOLCADIK,
    basedOn: 'Átváltás százalék, tört és tizedes tört között',
    problem: `Írd fel hiányzó alakokban a következő mennyiségeket!
a) A $0{,}25$ tizedes törtet és az $1{,}5$-öt százalékban.
b) A $0{,}4\\%$-ot és a $12{,}5\\%$-ot tizedes törtként és legegyszerűbb közönséges törtként.
c) A $\\frac{3}{8}$ törtet tizedes törtként és százalékban.`,
    figure: <PercentHundredGrid filledCount={25} title="A 0,25 = 25/100 = 25% a százas rácson" />,
    steps: [
      { text: `**a)** Tizedes törtből százalékba $100$-zal szorzunk: $0{,}25 \\cdot 100 = 25\\%$, illetve $1{,}5 \\cdot 100 = 150\\%$.` },
      { text: `**b)** Százalékból tizedes törtbe $100$-zal osztunk:
- $0{,}4\\% = 0{,}4 : 100 = 0{,}004 = \\frac{4}{1000} = \\frac{1}{250}$.
- $12{,}5\\% = 12{,}5 : 100 = 0{,}125 = \\frac{125}{1000} = \\frac{1}{8}$.` },
      { text: `**c)** Osszuk el $3$-at $8$-cal: $3 : 8 = 0{,}375$ (vagy $3 \\cdot \\frac{1}{8} = 3 \\cdot 0{,}125 = 0{,}375$). Százalékban: $0{,}375 \\cdot 100 = 37{,}5\\%$.` },
    ],
    answer: `a) $25\\%$ és $150\\%$; b) $0{,}004 = \\frac{1}{250}$ és $0{,}125 = \\frac{1}{8}$; c) $0{,}375 = 37{,}5\\%$.`,
  },

  // ── Közepes feladatok (difficulty: 2) ──────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Százalékalap keresése következtetéssel: hány oldalas a könyv?',
    difficulty: 2,
    levels: HATODIK,
    basedOn: 'A három alaptípus megoldása következtetéssel',
    problem: `Bence elolvasott egy regényből $63$ oldalt, ami a teljes könyv $35\\%$-a.
a) Hány oldalas a teljes könyv?
b) Hány oldal van még hátra a könyvből?`,
    figure: <PercentBarModel baseValue={180} partValue={63} percent={35} unit="oldal" unknown="base" title="Ha 35% = 63 oldal, mennyi a 100%?" />,
    steps: [
      { text: `**a)** Itt a teljes könyv oldalszáma a $100\\%$ (**százalékalap**), a $63$ oldal pedig a $35\\%$-os **százalékérték**.` },
      { text: `**$1\\%$ kiszámítása:** mivel $35\\% \\longleftrightarrow 63$ oldal, osszunk $35$-tel (vagy előbb $7$-tel az $5\\%$-hoz: $63 : 7 = 9$ oldal $= 5\\%$, majd $9 : 5 = 1{,}8$ oldal $= 1\\%$).` },
      { text: `**$100\\%$ kiszámítása:** $100 \\cdot 1{,}8 = 180$ oldal (vagy $5\\%$-ból $20$-szal szorozva: $20 \\cdot 9 = 180$ oldal).` },
      { text: `**b) Hátralévő oldalak:** $180 - 63 = 117$ oldal. *(Ellenőrzés: $180$-nak a $35\\%$-a $= 3 \\cdot 18 + 9 = 54 + 9 = 63$ oldal.)*` },
    ],
    answer: `a) A könyv $180$ oldalas; b) $117$ oldal van még hátra.`,
  },
  {
    type: 'example',
    title: 'Mindhárom típus szorzóval: töménység, adag és eredeti tömeg',
    difficulty: 2,
    levels: NYOLCADIK,
    basedOn: 'A három alaptípus szorzóval és a százalékháromszöggel',
    problem: `Oldd meg az alábbi három feladatot a szorzó-módszerrel!
a) Egy $400\\text{ g}$-os sóoldatban $50\\text{ g}$ só van. Hány százalékos az oldat?
b) Egy $240\\text{ kg}$-os szállítmány $12{,}5\\%$-a megsérült. Hány kilogramm sérült meg?
c) Egy gyűjtemény $35\\%$-a $84$ darab érme. Hány érméből áll a teljes gyűjtemény?`,
    figure: <PercentTriangleDiagram highlight="p" />,
    steps: [
      { text: `**a) Százalékláb ($p\\%$):** a teljes oldat $A = 400\\text{ g}$, a só $P = 50\\text{ g}$.
$$p\\% = \\frac{50}{400} \\cdot 100\\% = \\frac{1}{8} \\cdot 100\\% = 12{,}5\\%$$` },
      { text: `**b) Százalékérték ($P$):** $A = 240\\text{ kg}$, a szorzó $\\frac{12{,}5}{100} = 0{,}125 = \\frac{1}{8}$.
$$P = 240 \\cdot 0{,}125 = 240 : 8 = 30\\text{ kg}$$` },
      { text: `**c) Százalékalap ($A$):** $P = 84$ db, a szorzó $\\frac{35}{100} = 0{,}35$. Alap keresésekor **osztunk** a szorzóval:
$$A = 84 : 0{,}35 = 8400 : 35 = 240\\text{ db}$$
*(Ellenőrzés: $240 \\cdot 0{,}35 = 240 \\cdot \\frac{7}{20} = 12 \\cdot 7 = 84$.)*` },
    ],
    answer: `a) $12{,}5\\%$; b) $30\\text{ kg}$; c) $240$ érme.`,
  },
  {
    type: 'example',
    title: 'Kiegészítés 100%-ra: diákok egy iskolában',
    difficulty: 2,
    basedOn: 'Összehasonlító és szöveges százalékfeladatok',
    problem: `Egy iskolában $600$ diák tanul, és a tanulók $45\\%$-a fiú. Hány **lány** tanul az iskolában?`,
    figure: <PercentBarModel baseValue={600} partValue={330} percent={55} unit="fő" unknown="part" title="Ha 45% a fiúk aránya, mennyi a lányoké (55%)?" />,
    steps: [
      { text: `**1. Mi a $100\\%$?** A teljes iskola ($A = 600$ diák).` },
      { text: `**2. A lányok százalékos aránya:** mivel minden diák vagy fiú, vagy lány, a lányok aránya $100\\% - 45\\% = 55\\%$.` },
      { text: `**3. A lányok számának kiszámítása:**
- *Következtetéssel:* $1\\% = 600 : 100 = 6$ diák, így $55\\% = 55 \\cdot 6 = 330$ lány.
- *Szorzóval:* $600 \\cdot 0{,}55 = 330$ lány.
*(Másik út: fiúk száma $45 \\cdot 6 = 270$, lányok $600 - 270 = 330$.)*` },
    ],
    answer: `Az iskolában $330$ lány tanul.`,
  },

  // ── Nehéz feladatok (difficulty: 3) ────────────────────────
  { type: 'section', title: 'Nehéz feladatok' },
  {
    type: 'example',
    title: 'Több rész és a maradék hány százalék? (6. osztály)',
    difficulty: 3,
    levels: HATODIK,
    basedOn: 'Összehasonlító és szöveges százalékfeladatok',
    problem: `Egy tábori túra során a gyerekek első nap megtették a teljes út $25\\%$-át, második nap a teljes út $40\\%$-át, harmadik nap pedig a hátralévő $14\\text{ km}$-t.
a) A teljes út hány százalékát tették meg a harmadik napon?
b) Hány kilométeres volt a teljes túra?`,
    steps: [
      { text: `**a) A harmadik nap százaléka:** mindkét első napi adat a **teljes útra** vonatkozik, ezért összeadhatók: $25\\% + 40\\% = 65\\%$. A harmadik napra maradt: $100\\% - 65\\% = 35\\%$.` },
      { text: `**b) A teljes túra ($100\\%$):** tudjuk, hogy a $35\\%$ értéke $14\\text{ km}$.` },
      { text: `Osszuk el mindkét oldalt $7$-tel, hogy megkapjuk az $5\\%$-ot: $5\\% \\longleftrightarrow 14 : 7 = 2\\text{ km}$.` },
      { text: `Mivel $100\\% = 20 \\cdot 5\\%$, a teljes út: $20 \\cdot 2 = 40\\text{ km}$. *(Ellenőrzés: 1. nap $25\\% = 10\\text{ km}$, 2. nap $40\\% = 16\\text{ km}$, 3. nap $14\\text{ km}$; $10 + 16 + 14 = 40\\text{ km}$.)*` },
    ],
    answer: `a) $35\\%$-át; b) $40\\text{ km}$-es volt a teljes túra.`,
  },
  {
    type: 'example',
    title: 'Két különböző alap összehasonlítása (8. osztály)',
    difficulty: 3,
    levels: NYOLCADIK,
    basedOn: 'Összehasonlító és szöveges százalékfeladatok',
    problem: `Oldd meg az alábbi két összehasonlító százalékos feladatot!
a) Mennyi az $a$ szám értéke, ha $a$-nak a $15\\%$-a megegyezik $90$-nek a $20\\%$-ával?
b) A $300$-nak a $120\\%$-a hány százaléka a $450$-nek?`,
    steps: [
      { text: `**a) Jobb oldal kiszámítása:** $90$-nek a $20\\%$-a $= 90 \\cdot 0{,}20 = 18$.` },
      { text: `**Visszakövetkeztetés $a$-ra:** most azt keressük, melyik $a$ számnak a $15\\%$-a a $18$:
$$a \\cdot 0{,}15 = 18 \\implies a = 18 : 0{,}15 = 1800 : 15 = 120$$
*(Ellenőrzés: $120 \\cdot 0{,}15 = 18$ és $90 \\cdot 0{,}20 = 18$.)*` },
      { text: `**b) Első mennyiség:** a $300$ $120\\%$-a $= 300 \\cdot 1{,}20 = 360$.` },
      { text: `**Viszonyítás a $450$-hez ($450$ a $100\\%$ alap!):**
$$\\frac{360}{450} \\cdot 100\\% = \\frac{4}{5} \\cdot 100\\% = 80\\%$$` },
    ],
    answer: `a) $a = 120$; b) $80\\%$-a.`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák feladatmegoldás közben' },
  {
    type: 'mistake',
    title: 'Rossz mennyiséget választ 100%-nak (alap és érték felcserélése)',
    wrong: `„Melyik számnak a $20\\%$-a a $30$?” — Diák megoldása: $30 \\cdot 0{,}20 = 6$.`,
    why: `A feladatban **nem** a $30$ a $100\\%$, hanem a keresett szám! Ha annak a számnak a $20\\%$-a (ötöde) $30$, akkor a számnak ötször akkorának kell lennie.`,
    right: `$20\\% \\longleftrightarrow 30 \\implies 100\\% \\longleftrightarrow 30 \\cdot 5 = 150$ (vagy $30 : 0{,}20 = 150$).`,
  },
  {
    type: 'mistake',
    title: 'Oldat töménységénél csak a víz tömegével oszt a teljes oldat helyett',
    levels: NYOLCADIK,
    wrong: `„$200\\text{ g}$ vízben feloldunk $50\\text{ g}$ cukrot. Hány százalékos az oldat?” — Diák megoldása: $\\frac{50}{200} = 25\\%$.`,
    why: `A töménységnél a $100\\%$-os alap mindig a **teljes oldat tömege** (cukor $+$ víz együtt), nem csak a víz!`,
    right: `A teljes oldat tömege $200 + 50 = 250\\text{ g}$, így a töménység $\\frac{50}{250} \\cdot 100\\% = \\frac{1}{5} \\cdot 100\\% = 20\\%$.`,
  },
  {
    type: 'tip',
    title: 'Gyors becslő próba a végeredmény után',
    body: `Mindig nézd meg fél másodpercig, hogy reális-e a válaszod!
- Ha $50\\%$-nál kisebb részt keresel, az eredmény kisebb kell legyen az alap felénél.
- Ha $100\\%$-nál nagyobb százalékot veszel (pl. $120\\%$), az eredmény nagyobb kell legyen az alapnál.
- Ha a százalékértékből keresed a $100\\%$-os alapot és a megadott rész $< 100\\%$, akkor az alap **nagyobb** lesz a megadott számnál.`,
  },

  // ── Így jöhet a felvételin ─────────────────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Százalékok az iskolai sportnapon (6. osztály)',
    points: 5,
    levels: HATODIK,
    problem: `Egy iskola sportnapján összesen $200$ tanuló vett részt.
a) A résztvevők $35\\%$-a futóversenyen indult. Hány tanuló futott?
b) A többi tanuló közül $52$ fő kosárlabdázott. A **teljes résztvevői létszám** hány százaléka kosárlabdázott?
c) Egy másik feladatban a diákok által gyűjtött pontok $20\\%$-a $18$ pont volt. Hány pontot gyűjtöttek összesen?`,
    steps: [
      { text: `**a) Futók száma ($P$):** $100\\% = 200$ tanuló $\\implies 1\\% = 2$ tanuló. A $35\\%$ értéke: $35 \\cdot 2 = 70$ tanuló.` },
      { text: `**b) Kosárlabdázók aránya ($p\\%$):** a teljes létszám ($200$ fő) a $100\\%$, ennek $52$ fő a része. Törtként: $\\frac{52}{200} = \\frac{26}{100} = 26\\%$.` },
      { text: `**c) Összes pont ($A$):** a $20\\%$ pontosan az ötödrész ($\\frac{1}{5}$). Ha a pontok ötöde $18$ pont, akkor az összes pont $18 \\cdot 5 = 90$ pont. *(Ellenőrzés: $90$-nek a $20\\%$-a $= 90 : 5 = 18$.)*` },
    ],
    answer: `a) $70$ tanuló; b) $26\\%$-a; c) $90$ pont.`,
    scoring: [
      `2 pont: az a) részben az $1\\%$ ($2$ fő) és a futók számának ($70$ fő) helyes kiszámítása.`,
      `2 pont: a b) részben a $\\frac{52}{200}$ hányados felírása és $26\\%$-ra alakítása.`,
      `1 pont: a c) részben az összes pont ($90$ pont) helyes visszaszámítása.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Nyári tábor és könyvgyűjtés: mindhárom százaléktípus (6. feladat)',
    points: 5,
    levels: NYOLCADIK,
    problem: `Egy nyári táborba jelentkező diákok $40\\%$-a alsós, a többiek felsősök. A felsősök száma $72$ fő.

**Írd le a számolás menetét!**
a) Hány diák jelentkezett összesen a táborba?
b) A táborba jelentkezők közül $15$ fő vegetáriánus étrendet kért. A táborozók hány százaléka kért vegetáriánus étrendet?
c) A tábori könyvtárban lévő könyvek száma $125\\%$-a a tavalyi $120$ könyvnek. Hány könyv van idén a tábori könyvtárban?`,
    steps: [
      { text: `**a) Teljes létszám ($A$):** ha a jelentkezők $40\\%$-a alsós, akkor a felsősök aránya $100\\% - 40\\% = 60\\%$.` },
      { text: `A $72$ felsős tehát a teljes létszám $60\\%$-a:
$$A = 72 : 0{,}60 = 720 : 6 = 120\\text{ fő}$$
*(Ellenőrzés: $120$-nak a $40\\%$-a $48$ alsós, a $60\\%$-a $72$ felsős; $48 + 72 = 120$.)*` },
      { text: `**b) Vegetáriánusok aránya ($p\\%$):** a teljes létszám ($120$ fő) a $100\\%$:
$$p\\% = \\frac{15}{120} \\cdot 100\\% = \\frac{1}{8} \\cdot 100\\% = 12{,}5\\%$$` },
      { text: `**c) Idei könyvek száma ($P$, $100\\%$-nál nagyobb százalék):**
$$120 \\cdot 1{,}25 = 120 \\cdot \\frac{5}{4} = 150\\text{ könyv}$$` },
    ],
    answer: `a) $120$ diák; b) $12{,}5\\%$; c) $150$ könyv.`,
    scoring: [
      `1 pont: a felsősök százalékos arányának ($60\\%$) felismerése.`,
      `1 pont: az összes táborozó létszámának ($120$ fő) helyes kiszámítása.`,
      `2 pont: a vegetáriánus étrendet kérők százalékának ($\\frac{15}{120} \\cdot 100\\% = 12{,}5\\%$) hibátlan kiszámítása.`,
      `1 pont: az idei könyvek számának ($120 \\cdot 1{,}25 = 150$) meghatározása.`,
    ],
  },
  {
    type: 'link',
    levels: HATODIK,
    target: 'theory',
    body: `Ha szeretnéd átismételni a nevezetes százalékokat vagy az $1\\%$-os következtetést, térj vissza a Tananyag fülre!`,
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'theory',
    body: `Ha szeretnéd átismételni az átváltásokat, a szorzó-módszert vagy a százalékháromszöget, térj vissza a Tananyag fülre!`,
  },
];
