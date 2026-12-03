import type { ExamType, LessonBlock } from '../../../types';
import { FractionBars, FractionPies, bar } from '../figures';
import { DualFractionLine, FractionTransform, GroupedGrid } from './figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

const SUMMARY_HATODIK = [
  `**Bővítés:** a számlálót és a nevezőt is ugyanazzal a 0-tól különböző számmal **szorozzuk** – a tört értéke nem változik.`,
  `**Egyszerűsítés:** a számlálót és a nevezőt is egy közös osztójukkal **osztjuk**. Összeadással vagy kivonással soha nem bővítünk és nem egyszerűsítünk!`,
  `**Legegyszerűbb alak:** akkor van kész, ha a számlálónak és a nevezőnek nincs 1-nél nagyobb közös osztója.`,
  `**Kétlépéses hiányzó szám:** ha a nevező nem osztója a célnak ($\\frac{12}{18} = \\frac{?}{15}$), **előbb egyszerűsíts** ($\\frac{2}{3}$), **aztán bővíts** ($\\frac{10}{15}$).`,
  `**Vegyes szám:** egyszerűsítéskor az **egész rész változatlan marad**, csak a törtrészt egyszerűsítjük ($2\\frac{6}{9} = 2\\frac{2}{3}$).`,
  `**Hasznos trükkök:** 10-es vagy 100-as nevezőre bővítés; szorzatalaknál a tényezőket külön-külön is egyszerűsítheted szorzás előtt.`,
];

/**
 * 2.2 Törtek bővítése és egyszerűsítése – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const bovitesTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `Egy fél pizza pontosan ugyanannyi, mint két negyed vagy négy nyolcad pizza. Ha ugyanazt a mennyiséget apróbb darabokra vágjuk, vagy a kis darabokat nagyobbakba fogjuk össze, a tört számai megváltoznak, de maga a mennyiség **ugyanannyi marad**. Ebben a leckében ezt tanulod meg biztosan használni.`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `A **bővítés** és az **egyszerűsítés** a törtszámolás két legfontosabb eszköze. Bővítéssel hozzuk közös nevezőre a törteket az összehasonlításhoz és az összeadáshoz (**2.3**, **2.4**), illetve 10-es, 100-as nevezőre a tizedes törtekhez (**2.8**). Egyszerűsítéssel pedig átlátható, végső alakra hozzuk a számolások eredményét.`,
  },

  // ── 1. Egyenlő törtek ──────────────────────────────────────
  { type: 'section', title: 'Egyenlő törtek: ugyanaz a rész többféleképpen' },
  {
    type: 'definition',
    term: 'Egyenlő törtek',
    body: `Két tört **egyenlő**, ha ugyanazt a részt jelölik ugyanabból az egészből, hiába más a számlálójuk és a nevezőjük.`,
  },
  {
    type: 'figure',
    figure: (
      <FractionBars
        rows={[
          bar(2, 1, { label: { n: 1, d: 2 }, sub: 2 }),
          bar(4, 2, { label: { n: 2, d: 4 }, sub: 2 }),
          bar(8, 4, { label: { n: 4, d: 8 } }),
        ]}
      />
    ),
    caption: 'A három szalagon pontosan ugyanakkora rész színes: 1/2 = 2/4 = 4/8. A szaggatott vonalak mutatják, hogyan lesznek egyre apróbbak a darabok.',
  },
  {
    type: 'figure',
    figure: (
      <FractionPies
        r={44}
        pies={[
          { parts: 3, filled: 1, label: { n: 1, d: 3 } },
          { parts: 6, filled: 2, label: { n: 2, d: 6 } },
        ]}
      />
    ),
    caption: 'Ha minden harmad szeletet kettévágunk, kétszer annyi szelet lesz az egészben (6), és kétszer annyi a színes részben (2): 1/3 = 2/6.',
  },
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `Miért egyenlő $\\frac{1}{2}$, $\\frac{2}{4}$ és $\\frac{4}{8}$? Mert ha kétszer annyi egyforma szeletre vágjuk a pizzát, akkor kétszer annyi szelet kell ahhoz, hogy ugyanakkora részt kapjunk. Érdemes megjegyezni néhány gyakori egyenlő törtet: $\\frac{1}{2} = \\frac{2}{4} = \\frac{4}{8} = \\frac{5}{10}$, $\\frac{1}{3} = \\frac{2}{6}$, $\\frac{3}{4} = \\frac{6}{8}$.`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `Minden törtnek **végtelen sok** egyenlő alakja van (például $\\frac{2}{3} = \\frac{4}{6} = \\frac{6}{9} = \\frac{8}{12} = \\dots$). A számegyenesen ezek mind **ugyanarra a pontra** esnek – ugyanazt a számot írják le más-más beosztással.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <DualFractionLine
        topTicks={3}
        bottomTicks={6}
        topMarks={[{ value: 2 / 3, label: { n: 2, d: 3 } }]}
        bottomMarks={[{ value: 4 / 6, label: { n: 4, d: 6 } }]}
        guides={[2 / 3]}
      />
    ),
    caption: 'A 2/3 és a 4/6 a számegyenesen pontosan egymás alá, ugyanarra a pontra esik.',
  },

  // ── 2. Bővítés ─────────────────────────────────────────────
  { type: 'section', title: 'Bővítés: finomabb felosztás' },
  {
    type: 'rule',
    levels: NEGYEDIK,
    title: 'Továbbosztás (bővítés)',
    body: `Ha minden szeletet ugyanannyi (például 2, 3 vagy 5) egyforma kis szeletre vágunk fel, akkor a **számlálót** és a **nevezőt** is ugyanazzal a számmal **szorozzuk**.

*Szemléltetés:* $\\frac{1}{3} = \\frac{1 \\cdot 2}{3 \\cdot 2} = \\frac{2}{6}$ és $\\frac{3}{4} = \\frac{3 \\cdot 2}{4 \\cdot 2} = \\frac{6}{8}$.`,
  },
  {
    type: 'definition',
    levels: FELSO,
    term: 'Bővítés',
    body: `Egy tört **bővítése** azt jelenti, hogy a számlálót és a nevezőt is ugyanazzal a 0-tól különböző számmal **megszorozzuk**. A tört értéke nem változik:

$$
\\frac{a}{b} = \\frac{a \\cdot c}{b \\cdot c} \\qquad (c \\neq 0)
$$`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <FractionTransform
        steps={[
          { n: 3, d: 5 },
          { n: 12, d: 20 },
        ]}
        arrows={[{ op: '· 4' }]}
      />
    ),
    caption: 'Bővítés 4-gyel: fent is és lent is 4-gyel szorzunk.',
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <FractionBars rows={[bar(5, 3, { label: { n: 3, d: 5 }, sub: 4 })]} />,
    caption: 'Minden ötödöt 4 egyforma kis részre osztva 5 · 4 = 20 rész lesz az egész, ebből 3 · 4 = 12 színes.',
  },
  {
    type: 'rule',
    levels: FELSO,
    title: 'Bővítés adott nevezőre vagy számlálóra',
    body: `Ha adott nevezőre (vagy számlálóra) kell bővítened, először nézd meg, **hányszorosára** nőtt az ismert tag, majd a másik tagot is ugyanazzal a számmal szorozd meg!

*Szemléltetés:* $\\frac{3}{5} = \\frac{?}{35}$ esetén $35 : 5 = 7$, ezért 7-tel bővítünk: $\\frac{3 \\cdot 7}{5 \\cdot 7} = \\frac{21}{35}$. Ugyanígy bővítünk közös nevezőre (**2.3**, **2.4**) vagy 10-es, 100-as nevezőre (**2.8**).`,
  },
  {
    type: 'mistake',
    title: 'Bővítés hozzáadással',
    wrong: `„Ha a számlálóhoz és a nevezőhöz is ugyanannyit adok hozzá, egyenlő törtet kapok: $\\frac{2}{3} = \\frac{2 + 2}{3 + 2} = \\frac{4}{5}$.”`,
    why: `Hozzáadáskor a kisebbik szám arányaiban nagyobbat nő, ezért a tört értéke **megváltozik** ($\\frac{2}{3} < \\frac{4}{5}$).`,
    right: `Bővíteni csak **szorzással** szabad! Például 2-vel bővítve: $\\frac{2 \\cdot 2}{3 \\cdot 2} = \\frac{4}{6}$.`,
  },

  // ── 3. Egyszerűsítés ───────────────────────────────────────
  { type: 'section', title: 'Egyszerűsítés: összevonás nagyobb darabokká' },
  {
    type: 'rule',
    levels: NEGYEDIK,
    title: 'Összevonás (egyszerűsítés)',
    body: `Ha a színes és a fehér részeket is egyforma nagyobb csomagokba (2-esével, 3-asával, 4-esével, 5-ösével) tudjuk összefogni, akkor a **számlálót** és a **nevezőt** is ugyanazzal a számmal **osztjuk**. Amikor már tovább nem tudjuk összevonni, megkaptuk a **legegyszerűbb törtet**.

*Szemléltetés:* $\\frac{4}{8} \\to \\frac{2}{4} \\to \\frac{1}{2}$, illetve $\\frac{6}{10} \\to \\frac{3}{5}$.`,
  },
  {
    type: 'figure',
    figure: <GroupedGrid rows={2} cols={6} filled={4} byColumn groupRows={2} groupCols={2} />,
    caption: '12 négyzetből 4 színes (4/12). Ha 4-esével (szaggatott keretekkel) összefogjuk őket, 3 egyforma nagy rész közül 1 színes: 4/12 = 1/3.',
  },
  {
    type: 'definition',
    levels: FELSO,
    term: 'Egyszerűsítés',
    body: `Egy tört **egyszerűsítése** azt jelenti, hogy a számlálót és a nevezőt is elosztjuk egy 1-nél nagyobb **közös osztójukkal**. A tört értéke nem változik:

$$
\\frac{a}{b} = \\frac{a : c}{b : c} \\qquad (c \\neq 0 \\text{ közös osztó})
$$`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <FractionTransform
        steps={[
          { n: 24, d: 32 },
          { n: 3, d: 4 },
        ]}
        arrows={[{ op: ': 8' }]}
      />
    ),
    caption: 'Egyszerűsítés 8-cal: mindkét tagot elosztjuk 8-cal.',
  },
  {
    type: 'mistake',
    levels: FELSO,
    title: 'Csak az egyik számot vagy összeadott tagokat egyszerűsít',
    wrong: `„A $\\frac{6 + 5}{6 + 7}$ törtben kihúzom a 6-ost, és marad $\\frac{5}{7}$.”`,
    why: `A törtvonalnál csak **közös szorzótényezővel** lehet egyszerűsíteni, összeadás tagjaival tilos! Ellenőrzés: $\\frac{6 + 5}{6 + 7} = \\frac{11}{13} \\neq \\frac{5}{7}$.`,
    right: `Egyszerűsítésnél mindig **mindkét** teljes tagot (vagy szorzatnál egy-egy tényezőt) oszd el ugyanazzal a számmal.`,
  },

  // ── 4. A tört legegyszerűbb alakja ─────────────────────────
  { type: 'section', title: 'A tört legegyszerűbb alakja', levels: FELSO },
  {
    type: 'definition',
    levels: FELSO,
    term: 'Legegyszerűbb alak',
    body: `Egy tört **tovább nem egyszerűsíthető** (legegyszerűbb alakú), ha a számlálónak és a nevezőnek az 1-en kívül nincs közös osztója (más szóval **relatív prímek**).`,
  },
  {
    type: 'rule',
    levels: FELSO,
    title: 'Lépésenként vagy egy lépésben?',
    body: `- **Lépésenként:** az oszthatósági jelek segítségével osztunk 2-vel, 3-mal, 5-tel, 10-zel…, amíg marad közös osztó: $\\frac{36}{48} \\xrightarrow{:2} \\frac{18}{24} \\xrightarrow{:2} \\frac{9}{12} \\xrightarrow{:3} \\frac{3}{4}$.
- **Egy lépésben:** a **legnagyobb közös osztóval (LNKO)** osztunk: $\\text{LNKO}(36, 48) = 12$, így $\\frac{36 : 12}{48 : 12} = \\frac{3}{4}$ (az LNKO kiszámítását részletesen a **3.8** altéma tárgyalja).`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `Ha a számlálóban és a nevezőben **szorzat** áll (például $\\frac{12 \\cdot 15}{20 \\cdot 9}$), ne szorozd össze előre a nagy számokat! A számláló bármelyik tényezője egyszerűsíthető a nevező bármelyik tényezőjével: 12 és 20 osztható 4-gyel (marad 3 és 5), 15 és 9 osztható 3-mal (marad 5 és 3), majd az 5-ösök és a 3-asok is kiesnek, így az eredmény 1.`,
  },

  // ── 5. Hiányzó számláló vagy nevező ────────────────────────
  { type: 'section', title: 'Hiányzó számláló vagy nevező megkeresése', levels: FELSO },
  {
    type: 'rule',
    levels: FELSO,
    title: 'Közvetlen és kétlépéses módszer',
    body: `- **Közvetlen út:** ha az egyik nevező többszöröse a másiknak ($\\frac{3}{7} = \\frac{?}{28}$), azonnal látod a szorzót ($28 : 7 = 4 \\Rightarrow 3 \\cdot 4 = 12$).
- **Kétlépéses út (előbb egyszerűsíts, aztán bővíts!):** ha a 18 nem osztója a 15-nek ($\\frac{12}{18} = \\frac{?}{15}$), először hozd legegyszerűbb alakra a $\\frac{12}{18}$-at ($\\frac{2}{3}$), majd bővítsd 5-tel ($\\frac{10}{15}$)!`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <FractionTransform
        steps={[
          { n: 12, d: 18 },
          { n: 2, d: 3 },
          { n: 10, d: 15 },
        ]}
        arrows={[{ op: ': 6' }, { op: '· 5' }]}
      />
    ),
    caption: 'A 18 nem osztója a 15-nek, de a 3 igen: egyszerűsítés után már könnyű bővíteni.',
  },
  {
    type: 'text',
    levels: FELSO,
    body: `Két gyakori felvételi gondolat, amihez még egyenlet sem kell:
- **Ha a számlálóhoz hozzáadunk egy számot:** nézd meg, **hányszorosára** nőtt a számláló! Például ha a $\\frac{4}{7}$ számlálójához 8-at adunk, $4 + 8 = 12$, ami a 4-nek a **3-szorosa**. Ezért a nevezőt is 3-szorosára bővítjük ($7 \\cdot 3 = 21$), vagyis $21 - 7 = 14$-et kell hozzáadni.
- **Egyenlő törtek felsorolása:** ha adott nevezőhatárnál vagy adott számláló + nevező összegnél keresel egyenlő törtet, egyszerűsítés után bővíts sorban 2-vel, 3-mal, 4-gyel… ($\\frac{2}{5}, \\frac{4}{10}, \\frac{6}{15}\\dots$), amíg a feltétel teljesül.`,
  },

  // ── 6. Egész számok és vegyes számok ───────────────────────
  { type: 'section', title: 'Egész számok és vegyes számok egyszerűsítése', levels: FELSO },
  {
    type: 'text',
    levels: FELSO,
    body: `Minden egész szám felírható 1 nevezőjű törtként, és tetszőleges nevezőre bővíthető: $3 = \\frac{3}{1} = \\frac{15}{5}$. **Vegyes szám** egyszerűsítésekor **csak a törtrészt** egyszerűsítjük, az egész rész változatlan marad: $2\\frac{6}{9} = 2\\frac{2}{3}$. Áltörtet egyszerűsíthetsz vegyes számmá alakítás előtt vagy után is – ugyanazt az eredményt kapod.`,
  },
  {
    type: 'mistake',
    levels: FELSO,
    title: 'Az egészrészt is elosztja',
    wrong: `„$2\\frac{4}{6}$-ot egyszerűsítem 2-vel: $1\\frac{2}{3}$.”`,
    why: `A 2 egész nem a tört része ($2\\frac{4}{6} = 2 + \\frac{4}{6}$); ha elosztod 2-vel, elveszítesz egy egészet!`,
    right: `Csak a törtrészt egyszerűsítsd: $2\\frac{4}{6} = 2\\frac{2}{3}$.`,
  },

  // ── 7. Negatív törtek és előjelek ──────────────────────────
  { type: 'section', title: 'Negatív törtek és előjelek', levels: NYOLCADIK },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Hová kerülhet a mínuszjel?',
    body: `Egy negatív tört előjele állhat a tört előtt, a számlálóban vagy a nevezőben – a három alak **egyenlő**:

$$
-\\frac{2}{3} = \\frac{-2}{3} = \\frac{2}{-3}
$$

Ha a számlálóban és a nevezőben is negatív jel van, a két mínusz **pozitívat** ad: $\\frac{-10}{-15} = \\frac{10}{15} = \\frac{2}{3}$. Ha mindkét tagot $-1$-gyel szorozzuk, mindkét előjel megfordul, az érték pedig változatlan marad.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `Negatív vegyes szám egyszerűsítésénél is csak a törtrész egyszerűsödik, az előjel és az egész rész változatlan marad: $-3\\frac{18}{24} = -3\\frac{3}{4}$. Hiányzó tagos feladatnál (például $\\frac{-18}{24} = \\frac{x}{-12}$) előbb egyszerűsítsd az ismert oldalt ($-\\frac{3}{4}$), majd igazítsd a mínuszjelet a nevezőbe ($\\frac{3}{-4}$): így azonnal látszik, hogy 3-mal bővítve $x = 9$.`,
  },

  // ── 8. Egyenlő törtek adott feltételekkel ──────────────────
  { type: 'section', title: 'Egyenlő törtek adott feltételekkel', levels: NYOLCADIK },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Az általános alak: (k · a) / (k · b)',
    body: `Ha egy tört legegyszerűbb alakja $\\frac{a}{b}$, akkor minden vele egyenlő tört felírható:

$$
\\frac{k \\cdot a}{k \\cdot b} \\qquad (k \\neq 0 \\text{ egész})
$$`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `Három tipikus felvételi feladat egyetlen modellre épül:
1. **Összeg, különbség vagy szorzat adott:** ha egy $\\frac{3}{5}$-del egyenlő tört számlálójának és nevezőjének összege 32, akkor $(3 + 5) \\cdot k = 32 \\Rightarrow 8k = 32 \\Rightarrow k = 4$, tehát a tört $\\frac{12}{20}$.
2. **Korlátos nevező / kétjegyű tagok:** írj fel egyenlőtlenséget $k$-ra! Például kétjegyű nevezőnél $10 \\le 4k \\le 99 \\Rightarrow 3 \\le k \\le 24$.
3. **Mennyit adjunk a nevezőhöz?** Nézd meg, hányszorosára változott a számláló – a nevezőnek is ugyanannyiszorosára kell változnia, a kettő különbsége adja a hozzáadandó számot.`,
  },

  // ── 9. Összevetés / döntési táblázat ───────────────────────
  { type: 'section', title: 'Mire figyelj, és melyik utat válaszd?' },
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `| Mit látsz a feladatban? | Mit csinálj? | Mire figyelj? |
|---|---|---|
| Apróbb szeletekre vágjuk (továbbosztás) | **Szorozd** fent és lent ugyanazzal a számmal | Hozzáadni tilos! |
| Nagyobb darabokba fogjuk össze (összevonás) | **Oszd el** fent és lent ugyanazzal a számmal | Mindkét számot oszd el! |
| „Legegyszerűbb törtet” kérnek | Osztogass addig, amíg már nincs közös osztó | Pl. $\\frac{4}{8} \\to \\frac{2}{4} \\to \\frac{1}{2}$ |`,
  },
  {
    type: 'text',
    levels: HATODIK,
    body: `| Mit kér a feladat? | Melyik út a leggyorsabb? | Példa |
|---|---|---|
| Közös nevező (**2.3**, **2.4**) vagy 10/100 nevező | **Bővítés** | $\\frac{7}{20} = \\frac{35}{100}$ |
| Végeredmény legegyszerűbb alakra hozása | **Egyszerűsítés** (lépésenként vagy LNKO-val) | $\\frac{36}{48} = \\frac{3}{4}$ |
| Hiányzó tag, de a nevezők nem osztói egymásnak | **Előbb egyszerűsíts, aztán bővíts!** | $\\frac{12}{18} = \\frac{2}{3} = \\frac{10}{15}$ |
| Vegyes szám egyszerűsítése | Az egész marad, **csak a törtrészt** oszd | $2\\frac{6}{9} = 2\\frac{2}{3}$ |`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `| Feladat típusa | Legjobb stratégia | Példa |
|---|---|---|
| Nagy számok / szorzatok egyszerűsítése | **Tényezőnkénti** egyszerűsítés, vagy LNKO | $\\frac{18 \\cdot 25}{15 \\cdot 24} = \\frac{5}{4}$ |
| Negatív tört vagy negatív nevező | Előjel rendezése ($-\\frac{a}{b} = \\frac{-a}{b} = \\frac{a}{-b}$) | $\\frac{-18}{24} = \\frac{3}{-4} = \\frac{9}{-12}$ |
| Összeg / különbség / szorzat / korlát adott | $\\frac{k \\cdot a}{k \\cdot b}$ általános alak | $(3 + 5)k = 32 \\Rightarrow k = 4$ |
| Hiányzó tag nem osztható nevezőkkel | **Előbb egyszerűsíts, aztán bővíts!** | $\\frac{14}{21} = \\frac{2}{3} = \\frac{10}{15}$ |`,
  },

  // ── Összefoglaló kártyák (szintenként 1 db) ────────────────
  {
    type: 'summary',
    levels: NEGYEDIK,
    items: [
      `**Egyenlő törtek:** ugyanazt a részt mutatják az egészből ($\\frac{1}{2} = \\frac{2}{4} = \\frac{4}{8} = \\frac{5}{10}$).`,
      `**Bővítés (továbbosztás):** a számlálót és a nevezőt is ugyanazzal a számmal **szorozzuk**.`,
      `**Egyszerűsítés (összevonás):** a számlálót és a nevezőt is ugyanazzal a számmal **osztjuk**, amíg meg nem kapjuk a **legegyszerűbb törtet**.`,
      `**Tilos hozzáadni!** Ha fent és lent is ugyanannyit adsz hozzá, megváltozik a tört értéke ($\\frac{1}{3} \\neq \\frac{2}{4}$).`,
      `Gyakori egyenlők: $\\frac{1}{2} = \\frac{2}{4} = \\frac{4}{8}$, $\\frac{1}{3} = \\frac{2}{6}$, $\\frac{3}{4} = \\frac{6}{8}$, $\\frac{2}{5} = \\frac{4}{10}$.`,
    ],
  },
  {
    type: 'summary',
    levels: HATODIK,
    items: SUMMARY_HATODIK,
  },
  {
    type: 'summary',
    levels: NYOLCADIK,
    items: [
      ...SUMMARY_HATODIK,
      `**Egy lépésben LNKO-val:** ha az LNKO-val osztasz, rögtön a legegyszerűbb alakot kapod.`,
      `**Előjelek:** $-\\frac{a}{b} = \\frac{-a}{b} = \\frac{a}{-b}$, míg $\\frac{-a}{-b} = \\frac{a}{b}$.`,
      `**Feltételes feladatok:** minden $\\frac{a}{b}$-vel egyenlő tört $\\frac{k \\cdot a}{k \\cdot b}$ alakú ($k \\neq 0$ egész).`,
    ],
  },

  // ── Gyors önellenőrzés (5 fogalmi kérdés) ──────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Mit csinálunk egy tört **bővítésekor**?`,
        options: [
          'A számlálóhoz és a nevezőhöz ugyanazt a számot adjuk hozzá',
          'A számlálót és a nevezőt ugyanazzal a 0-tól különböző számmal szorozzuk',
          'Csak a nevezőt szorozzuk meg',
        ],
        correct: 1,
        feedback: `Bővítéskor mindkét tagot ugyanazzal a 0-tól különböző számmal **szorozzuk**, így a tört értéke változatlan marad.`,
      },
      {
        question: `Igaz-e, hogy $\\frac{3}{4} = \\frac{3 + 2}{4 + 2} = \\frac{5}{6}$?`,
        options: [
          'Igen, mert mindkettőhöz 2-t adtunk',
          'Nem, mert hozzáadáskor megváltozik a tört értéke',
        ],
        correct: 1,
        feedback: `Bővíteni csak **szorzással** szabad; hozzáadáskor a tört értéke megváltozik ($\\frac{3}{4} = \\frac{9}{12} \\neq \\frac{10}{12} = \\frac{5}{6}$).`,
      },
      {
        question: `Melyik tört **nem** egyenlő a többivel: $\\frac{1}{2}$, $\\frac{2}{4}$, $\\frac{5}{10}$, $\\frac{2}{3}$?`,
        levels: NEGYEDIK,
        options: ['$\\frac{1}{2}$', '$\\frac{2}{4}$', '$\\frac{5}{10}$', '$\\frac{2}{3}$'],
        correct: 3,
        feedback: `Az $\\frac{1}{2}$, a $\\frac{2}{4}$ és az $\\frac{5}{10}$ mind pontosan egy felet mutat, a $\\frac{2}{3}$ viszont több a félnél.`,
      },
      {
        question: `Mikor van egy tört **legegyszerűbb alakban**?`,
        levels: HATODIK,
        options: [
          'Ha a számláló kisebb a nevezőnél',
          'Ha a számlálónak és a nevezőnek nincs 1-nél nagyobb közös osztója',
          'Ha a nevező 10 vagy 100',
        ],
        correct: 1,
        feedback: `Legegyszerűbb alakban a számláló és a nevező már nem osztható el ugyanazzal az 1-nél nagyobb számmal (relatív prímek).`,
      },
      {
        question: `Melyik tört egyenlő a $-\\frac{6}{10}$-dal?`,
        levels: NYOLCADIK,
        options: ['$\\frac{-3}{5}$', '$\\frac{-3}{-5}$', '$-\\frac{5}{3}$'],
        correct: 0,
        feedback: `2-vel egyszerűsítve $-\\frac{6}{10} = -\\frac{3}{5} = \\frac{-3}{5}$. A $\\frac{-3}{-5}$ pozitív ($+\\frac{3}{5}$), a $-\\frac{5}{3}$ pedig a reciprok ellentettje.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Lépésenként megoldott feladatok: egyenlő törtek ábrán, bővítés, egyszerűsítés, kétlépéses hiányzó tagok, feltételes feladatok és felvételi mintapéldák.`,
  },
];
