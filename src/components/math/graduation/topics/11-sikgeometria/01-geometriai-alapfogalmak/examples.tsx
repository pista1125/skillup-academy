import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  AdjacentVerticalAnglesFigure,
  CompoundLocusFigure,
  ParallelTransversalFigure,
  PerpendicularArmsFigure,
  PerpendicularBisectorFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 11.1 Alapfogalmak, szögek, ponthalmazok – KIDOLGOZOTT FELADATOK fül.
 * A `basedOn` mezők karakterre egyeznek a `theory.tsx` szakaszcímeivel!
 */
export const geometriaiAlapfogalmakExamples: GradLessonBlock[] = [
  {
    type: 'text',
    body: `Az alábbi kidolgozott példák sorban végigveszik az elmélet minden szakaszát: a szögpárok számításától a nevezetes ponthalmazokon át az emelt szintű diszkussziós és bizonyítási feladatokig. Minden lépést próbálj meg először önállóan átgondolni, csak utána nyisd le a megoldást!`,
  },

  // ── 1. Példa ─────────────────────────────────────────────────
  {
    type: 'example',
    title: 'Szakaszok és felezőpontok egy egyenesen',
    difficulty: 1,
    basedOn: 'Alapfogalmak: pont, egyenes, félegyenes, szakasz, sík',
    problem: `Egy egyenesen ebben a sorrendben fekszik négy pont: $A, B, C$ és $D$. Tudjuk, hogy $AB = 5\\text{ cm}$, $BC = 7\\text{ cm}$ és $CD = 4\\text{ cm}$. Jelölje $F_1$ az $AB$ szakasz, $F_2$ pedig a $CD$ szakasz felezőpontját! Mekkora az $F_1F_2$ szakasz hossza?`,
    steps: [
      {
        text: `Mivel a pontok $A, B, C, D$ sorrendben helyezkednek el az egyenesen, az $F_1F_2$ szakasz három egymáshoz csatlakozó darabból áll: $F_1B$, $BC$ és $CF_2$.`,
      },
      {
        text: `A felezőpont definíciója szerint: $F_1B = \\dfrac{AB}{2} = \\dfrac{5}{2} = 2{,}5\\text{ cm}$ és $CF_2 = \\dfrac{CD}{2} = \\dfrac{4}{2} = 2\\text{ cm}$.`,
      },
      {
        text: `Összeadjuk a három szakasz hosszát: $F_1F_2 = 2{,}5 + 7 + 2 = 11{,}5\\text{ cm}$.`,
      },
    ],
    answer: `Az $F_1F_2$ szakasz hossza **$11{,}5\\text{ cm}$**.`,
  },

  // ── 2. Példa ─────────────────────────────────────────────────
  {
    type: 'example',
    title: 'Szög és pótszöge egyenlettel',
    difficulty: 1,
    basedOn: 'Szögek és a szögek fajtái',
    problem: `Egy hegyesszög $24^\\circ$-kal nagyobb a pótszögénél. Mekkora ez a szög, és mekkora a kiegészítő szöge?`,
    steps: [
      {
        text: `Legyen a keresett szög $\\alpha$. A pótszöge (amely $90^\\circ$-ra egészíti ki) $90^\\circ - \\alpha$, a feltétel szerint pedig $\\alpha - 24^\\circ$.`,
      },
      {
        text: `Felírjuk az egyenletet: $\\alpha + (\\alpha - 24^\\circ) = 90^\\circ \\Rightarrow 2\\alpha = 114^\\circ \\Rightarrow \\alpha = 57^\\circ$.`,
      },
      {
        text: `Ellenőrzés: a pótszög $90^\\circ - 57^\\circ = 33^\\circ$, és valóban $57^\\circ - 33^\\circ = 24^\\circ$. A kiegészítő szög: $180^\\circ - 57^\\circ = 123^\\circ$.`,
      },
    ],
    answer: `A keresett szög **$57^\\circ$**, kiegészítő szöge **$123^\\circ$**.`,
  },

  // ── 3. Példa ─────────────────────────────────────────────────
  {
    type: 'example',
    title: 'Mellékszögek és két egyenes hajlásszöge',
    difficulty: 1,
    basedOn: 'Mellékszögek és csúcsszögek',
    problem: `Két metsző egyenes által bezárt két szomszédos (mellék-) szög mértéke $(3x + 15)^\\circ$ és $(2x - 10)^\\circ$. Határozd meg $x$ értékét, a négy keletkező szöget, valamint a két egyenes hajlásszögét!`,
    figure: <AdjacentVerticalAnglesFigure alphaLabel="2x − 10°" betaLabel="3x + 15°" />,
    steps: [
      {
        text: `A két szomszédos szög mellékszög, tehát összegük $180^\\circ$: $(3x + 15) + (2x - 10) = 180$.`,
      },
      {
        text: `Összevonunk és megoldjuk: $5x + 5 = 180 \\Rightarrow 5x = 175 \\Rightarrow x = 35$.`,
      },
      {
        text: `Visszahelyettesítve a két szög: $3 \\cdot 35^\\circ + 15^\\circ = 120^\\circ$ és $2 \\cdot 35^\\circ - 10^\\circ = 60^\\circ$. A csúcsszögek egyenlősége miatt a négy szög: $60^\\circ, 120^\\circ, 60^\\circ, 120^\\circ$.`,
      },
      {
        text: `Két egyenes hajlásszöge a nem tompa ($\\le 90^\\circ$) szög, vagyis $60^\\circ$.`,
      },
    ],
    answer: `$x = 35$, a négy szög **$60^\\circ, 120^\\circ, 60^\\circ, 120^\\circ$**, a két egyenes hajlásszöge **$60^\\circ$**.`,
  },

  // ── 4. Példa ─────────────────────────────────────────────────
  {
    type: 'example',
    title: 'Párhuzamos egyeneseket metsző szelő társszögei',
    difficulty: 2,
    basedOn: 'Párhuzamosokat metsző szelő: egyállású, váltó- és társszögek',
    problem: `Az $e \\parallel f$ egyeneseket metszi az $m$ szelő. Két belső társszög mértéke $(4x + 10)^\\circ$ és $(2x + 20)^\\circ$. Mekkora a keletkező 8 szög közül a hegyesszög és a tompaszög?`,
    figure: <ParallelTransversalFigure />,
    steps: [
      {
        text: `Mivel $e \\parallel f$, a belső társszögek összege $180^\\circ$: $(4x + 10) + (2x + 20) = 180$.`,
      },
      {
        text: `Rendezve: $6x + 30 = 180 \\Rightarrow 6x = 150 \\Rightarrow x = 25$.`,
      },
      {
        text: `A két szög: $4 \\cdot 25^\\circ + 10^\\circ = 110^\\circ$ és $2 \\cdot 25^\\circ + 20^\\circ = 70^\\circ$. Ellenőrzés: $110^\\circ + 70^\\circ = 180^\\circ$.`,
      },
    ],
    answer: `A keletkező hegyesszögek **$70^\\circ$**-osak, a tompaszögek **$110^\\circ$**-osak.`,
  },

  // ── 1. és 2. Tipikus hiba ────────────────────────────────────
  {
    type: 'mistake',
    title: 'Váltószögek összekeverése társszögekkel',
    wrong: `„Az $e \\parallel f$ egyeneseket metsző szelő egyik oldalán fekvő két belső szög váltószög, tehát egyenlők: $4x + 10 = 2x + 20 \\Rightarrow x = 5$.”`,
    why: `A szelő **ugyanazon oldalán** lévő két belső szög **társszög** (C-alak), nem váltószög! A társszögek összege $180^\\circ$, nem pedig egyenlők (kivéve, ha a szelő merőleges). Váltószögek a szelő **ellentétes** oldalán fekszenek (Z-alak).`,
    right: `Mindig nézd meg, a szelő melyik oldalán van a két szög: ellentétes oldal (Z) → **váltószög (egyenlők)**; azonos oldal (C) → **társszög (összegük $180^\\circ$)**.`,
  },
  {
    type: 'mistake',
    title: 'Egyállású szögek egyenlőségének feltételezése nem párhuzamos egyeneseknél',
    wrong: `„Mivel $\\alpha_1$ és $\\alpha_3$ egyállású szögek, biztosan egyenlők, tehát $\\alpha_3 = 65^\\circ$.”`,
    why: `Az „egyállású”, „váltó-” és „társszög” elnevezés csupán a két szög **helyzetét** írja le bármely két egyenesnél. Az egyenlőség (ill. a $180^\\circ$-os összeg) **kizárólag akkor** teljesül, ha a két metszett egyenes **párhuzamos** ($e \\parallel f$)!`,
    right: `Először mindig ellenőrizd a feladat szövegéből vagy korábbi lépésből, hogy valóban $e \\parallel f$ – és ezt írd is le az indoklásban: „mivel $e \\parallel f$, az egyállású szögek egyenlők”.`,
  },

  // ── 5. Példa ─────────────────────────────────────────────────
  {
    type: 'example',
    title: 'Merőleges szárú szögek kiszámítása',
    difficulty: 2,
    basedOn: 'Párhuzamos és merőleges szárú szögek',
    problem: `Két konvex szög szárai páronként merőlegesek. Az egyik szög hegyesszög, a másik tompaszög, és a tompaszög $36^\\circ$-kal kisebb a hegyesszög háromszorosánál. Mekkorák a szögek?`,
    figure: <PerpendicularArmsFigure />,
    steps: [
      {
        text: `Merőleges szárú szögek esetén, ha az egyik hegyesszög ($\\alpha$), a másik tompaszög ($\\gamma$), akkor összegük $180^\\circ$: $\\alpha + \\gamma = 180^\\circ$.`,
      },
      {
        text: `A szöveg szerint $\\gamma = 3\\alpha - 36^\\circ$. Behelyettesítve: $\\alpha + (3\\alpha - 36^\\circ) = 180^\\circ \\Rightarrow 4\\alpha = 216^\\circ \\Rightarrow \\alpha = 54^\\circ$.`,
      },
      {
        text: `Ebből $\\gamma = 180^\\circ - 54^\\circ = 126^\\circ$. Ellenőrzés: $3 \\cdot 54^\\circ - 36^\\circ = 162^\\circ - 36^\\circ = 126^\\circ$, és valóban hegyes + tompa.`,
      },
    ],
    answer: `A két szög **$54^\\circ$** és **$126^\\circ$**.`,
  },

  // ── 6. Példa ─────────────────────────────────────────────────
  {
    type: 'example',
    title: 'Pont távolsága két párhuzamos egyenestől',
    difficulty: 1,
    basedOn: 'Távolság: pont–pont, pont–egyenes, két párhuzamos egyenes',
    problem: `Két párhuzamos egyenes, $e$ és $f$ távolsága $12\\text{ cm}$. Egy $P$ pont $4\\text{ cm}$ távolságra van az $e$ egyenestől. Mekkora lehet a $P$ pont távolsága az $f$ egyenestől?`,
    steps: [
      {
        text: `Két eset lehetséges aszerint, hogy $P$ az $e$ egyenes melyik oldalán helyezkedik el:`,
      },
      {
        text: `**1. eset ($P$ az $e$ és $f$ közötti sávban van):** ekkor a két távolság összege adja $d(e, f)$-et, tehát $d(P, f) = 12 - 4 = 8\\text{ cm}$.`,
      },
      {
        text: `**2. eset ($P$ a sávon kívül, $e$ túlsó oldalán van):** ekkor $e$ választja el $P$-t és $f$-et, így $d(P, f) = 12 + 4 = 16\\text{ cm}$.`,
      },
    ],
    answer: `A $P$ pont távolsága az $f$ egyenestől **$8\\text{ cm}$** vagy **$16\\text{ cm}$** lehet.`,
  },

  // ── 7. Példa ─────────────────────────────────────────────────
  {
    type: 'example',
    title: 'Kör és párhuzamos egyenespár metszéspontjai',
    difficulty: 2,
    basedOn: 'Nevezetes ponthalmazok: kör és párhuzamos egyenespár',
    problem: `Egy egyenes út ($e$) szélén áll egy $O$ jelzőoszlop. Hány olyan $P$ pont van a síkban, amely $O$-tól $5\\text{ m}$, az $e$ úttól pedig $3\\text{ m}$ távolságra található? Milyen messze esik ezeknek a pontoknak az útra eső vetülete az $O$ oszloptól?`,
    steps: [
      {
        text: `Az $O$-tól $5\\text{ m}$-re lévő pontok halmaza az $O$ középpontú, $r = 5\\text{ m}$ sugarú kör ($k$).`,
      },
      {
        text: `Az $e$ egyenestől $3\\text{ m}$-re lévő pontok halmaza az $e$-vel párhuzamos $p_1, p_2$ egyenespár ($e$ mindkét oldalán egy-egy egyenes).`,
      },
      {
        text: `Mivel $O \\in e$, a kör középpontjának távolsága $p_1$-től és $p_2$-től is $3\\text{ m} < 5\\text{ m}$, ezért mindkét párhuzamos egyenes **2-2 pontban** metszi a kört → összesen **$4$ pont** van.`,
      },
      {
        text: `Ha $P$ egy megoldás és $T$ a vetülete $e$-n, akkor az $OTP$ derékszögű háromszögben $OP = 5\\text{ m}$, $PT = 3\\text{ m}$, így $OT = \\sqrt{5^2 - 3^2} = \\sqrt{16} = 4\\text{ m}$.`,
      },
    ],
    answer: `Összesen **$4$ ilyen pont** van, és mindegyikük $e$-re eső vetülete **$4\\text{ m}$**-re van az $O$ oszloptól.`,
  },

  // ── 3. és 4. Tipikus hiba ────────────────────────────────────
  {
    type: 'mistake',
    title: 'Adott egyenestől d távolságra lévő ponthalmaznál csak az egyik oldalra rajzolt párhuzamos',
    wrong: `„Az $e$ egyenestől $3\\text{ m}$-re lévő pontok egy $e$-vel párhuzamos $p$ egyenesen vannak, ez 2 pontban metszi a kört, tehát 2 megoldás van.”`,
    why: `Az $e$ egyenes a síkot **két félsíkra** osztja, és mindkét oldalon van egy-egy párhuzamos egyenes $3\\text{ m}$ távolságban. Ha csak az egyiket veszed figyelembe, a megoldások felét elveszíted!`,
    right: `Ha a feladat nem köti ki, hogy az $e$ egyenes *egyik adott oldalán* keresed a pontokat, a $d(P, e) = d$ feltétel ponthalmaza mindig **két párhuzamos egyenes** ($p_1 \\cup p_2$).`,
  },

  // ── 8. Példa ─────────────────────────────────────────────────
  {
    type: 'example',
    title: 'Szakaszfelező merőleges pontjának távolsága',
    difficulty: 2,
    basedOn: 'Szakaszfelező merőleges mint ponthalmaz',
    problem: `Az $AB$ szakasz hossza $12\\text{ cm}$. Egy $P$ pont egyenlő távolságra van $A$-tól és $B$-től, és $PA = 10\\text{ cm}$. Mekkora $PB$, és milyen távol van $P$ az $AB$ egyenestől?`,
    figure: <PerpendicularBisectorFigure />,
    steps: [
      {
        text: `A feltétel szerint $P$ egyenlő távolságra van $A$-tól és $B$-től, ezért $PB = PA = 10\\text{ cm}$, és $P$ rajta van az $AB$ szakasz $f$ felezőmerőlegesén.`,
      },
      {
        text: `Mivel $f$ az $AB$ szakasz $F$ felezőpontjában merőleges $AB$-re, a $P$ pont $AB$-től való távolsága pontosan a $PF$ szakasz hossza, és $AF = \\dfrac{12}{2} = 6\\text{ cm}$.`,
      },
      {
        text: `Az $AFP$ derékszögű háromszögben a Pitagorasz-tétellel: $PF = \\sqrt{PA^2 - AF^2} = \\sqrt{10^2 - 6^2} = \\sqrt{64} = 8\\text{ cm}$.`,
      },
    ],
    answer: `$PB = 10\\text{ cm}$, a $P$ pont távolsága az $AB$ egyenestől **$8\\text{ cm}$**.`,
  },

  // ── 9. Példa ─────────────────────────────────────────────────
  {
    type: 'example',
    title: 'Szögfelező pontja és száraktól való távolsága',
    difficulty: 1,
    basedOn: 'Szögfelező mint ponthalmaz',
    problem: `Az $\\angle AOB = 68^\\circ$ szög belsejében lévő $P$ pont távolsága az $OA$ szártól $4{,}5\\text{ cm}$, és az $OB$ szártól is $4{,}5\\text{ cm}$. Jelölje $T_1$ a $P$ pont merőleges vetületét az $OA$ száron! Mekkora a $\\angle AOP$ és a $\\angle OPT_1$ szög?`,
    steps: [
      {
        text: `Mivel $P$ a szög belsejében egyenlő távolságra van a két szártól ($4{,}5\\text{ cm}$), a szögfelező ponthalmaz-tétele szerint $P$ rajta van az $\\angle AOB$ szög felezőjén.`,
      },
      {
        text: `Ezért $\\angle AOP = \\dfrac{68^\\circ}{2} = 34^\\circ$.`,
      },
      {
        text: `Az $OT_1P$ háromszög $T_1$-nél derékszögű ($PT_1 \\perp OA$), így a két hegyesszög összege $90^\\circ$: $\\angle OPT_1 = 90^\\circ - 34^\\circ = 56^\\circ$.`,
      },
    ],
    answer: `$\\angle AOP = 34^\\circ$, $\\angle OPT_1 = 56^\\circ$.`,
  },

  // ── 5. Tipikus hiba ──────────────────────────────────────────
  {
    type: 'mistake',
    title: 'Szögfelező és szakaszfelező merőleges felcserélése',
    wrong: `„A háromszög $A$ és $B$ csúcsától egyenlő távolságra lévő pontok az $AB$ oldalhoz tartozó szögfelezőn vannak.”`,
    why: `A **két ponttól** ($A$-tól és $B$-től) egyenlő távolságra lévő pontok halmaza az $AB$ **szakaszfelező merőlegese**. A **szögfelező** ezzel szemben **két szártól** (egyenes/félegyenes) egyenlő távolságra lévő pontok halmaza!`,
    right: `Emlékezz a tárgyra: **2 pont** → **szakaszfelező merőleges** (köré írt kör középpontja); **2 szár / egyenes** → **szögfelező** (beírt kör középpontja).`,
  },

  // ── 10. Példa (EMELT) ────────────────────────────────────────
  {
    type: 'example',
    levels: EMELT,
    title: 'Két metsző egyenes szögfelezőpárja és merőlegessége',
    difficulty: 2,
    basedOn: 'Két metsző egyenestől egyenlő távolságra lévő pontok',
    problem: `Az $e$ és $f$ metsző egyenesek $50^\\circ$-os szöget zárnak be egymással. Jelölje $s_1$ és $s_2$ a két egyenestől egyenlő távolságra lévő pontok halmazát alkotó két egyenest! Mekkora szöget zár be $e$ az $s_1$-gyel és az $s_2$-vel, és igazold, hogy $s_1 \\perp s_2$!`,
    steps: [
      {
        text: `Az $e$ és $f$ egyenesek két $50^\\circ$-os és két $180^\\circ - 50^\\circ = 130^\\circ$-os szögtartományt határolnak.`,
      },
      {
        text: `Az $s_1$ egyenes a két $50^\\circ$-os csúcsszöget felezi, tehát $e$-vel $\\dfrac{50^\\circ}{2} = 25^\\circ$-os szöget zár be.`,
      },
      {
        text: `Az $s_2$ egyenes a két $130^\\circ$-os csúcsszöget felezi, tehát $e$-vel $\\dfrac{130^\\circ}{2} = 65^\\circ$-os szöget zár be (az $e$ egyenes másik oldalán).`,
      },
      {
        text: `Az $s_1$ és $s_2$ közötti szög a két fél-szög összege: $25^\\circ + 65^\\circ = 90^\\circ$, tehát $s_1 \\perp s_2$.`,
      },
    ],
    answer: `Az $e$ egyenes $s_1$-gyel **$25^\\circ$-os**, $s_2$-vel **$65^\\circ$-os** szöget zár be, és $25^\\circ + 65^\\circ = 90^\\circ$ miatt $s_1 \\perp s_2$.`,
  },

  // ── 3. Tipikus hiba (két szögfelezőből csak az egyik) ────────
  {
    type: 'mistake',
    title: 'Két metsző egyenes szögfelezőjéből csak az egyik megadása',
    wrong: `„Az $e$ és $f$ metsző egyenesektől egyenlő távolságra lévő pontok halmaza az általuk bezárt hegyesszög szögfelező egyenese.”`,
    why: `A két egyenes nemcsak két hegyesszöget, hanem két **tompaszöget** is bezár! A tompaszögek szögfelezőjén lévő pontok is pontosan egyenlő távolságra vannak $e$-től és $f$-től.`,
    right: `Két metsző egyenesnél mindig **mindkét** (egymásra merőleges) szögfelező egyenest ($s_1 \\cup s_2$) meg kell adni!`,
  },

  // ── 11. Példa (EMELT) ────────────────────────────────────────
  {
    type: 'example',
    levels: EMELT,
    title: 'Összetett ponthalmaz diszkussziója',
    difficulty: 3,
    basedOn: 'Összetett ponthalmaz-feladatok, diszkusszió és kétirányú bizonyítás',
    problem: `Adott két különböző pont, $A$ és $B$, valamint egy $e$ egyenes és egy $d > 0$ távolság. Határozd meg a sík azon $P$ pontjainak számát, amelyekre egyszerre teljesül $PA = PB$ és $d(P, e) = d$!`,
    figure: <CompoundLocusFigure />,
    steps: [
      {
        text: `Az első feltétel ($PA = PB$) ponthalmaza az $AB$ szakasz $f$ felezőmerőlegese. A második feltétel ($d(P, e) = d$) ponthalmaza az $e$-vel párhuzamos $p_1, p_2$ egyenespár ($e$ két oldalán $d$ távolságra). A keresett halmaz $f \\cap (p_1 \\cup p_2)$.`,
      },
      {
        text: `**1. eset: $AB$ nem merőleges $e$-re ($f \\nparallel e$).** Ekkor $f$ sem $p_1$-gyel, sem $p_2$-vel nem párhuzamos, ezért mindkettőt pontosan 1-1 pontban metszi. Mivel $p_1 \\cap p_2 = \\emptyset$, a két metszéspont biztosan különböző → **$2$ megoldás**.`,
      },
      {
        text: `**2. eset: $AB \\perp e$ ($f \\parallel e$).** Ekkor $f$ párhuzamos $p_1$-gyel és $p_2$-vel is. Jelölje $F$ az $AB$ szakasz felezőpontját (mivel $F \\in f$, az $f$ és $e$ távolsága $d(F, e)$):
- Ha $d(F, e) = d$, akkor $f$ egybeesik $p_1$ vagy $p_2$ egyikével → **végtelen sok megoldás** (a teljes $f$ egyenes).
- Ha $d(F, e) \\neq d$, akkor $f$-nek egyik párhuzamossal sincs közös pontja → **$0$ megoldás**.`,
      },
    ],
    answer: `Ha $AB \\not\\perp e$: **$2$ megoldás**. Ha $AB \\perp e$ és $d(F, e) = d$: **végtelen sok megoldás**. Ha $AB \\perp e$ és $d(F, e) \\neq d$: **$0$ megoldás**.`,
  },

  // ═════════════════════════════════════════════════════════════
  // ÉRETTSÉGI FELADATOK (2 KÖZÉP + 2 EMELT, OH PONTOZÁSSAL)
  // ═════════════════════════════════════════════════════════════

  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Érettségi I. rész – Szögek két párhuzamos egyenes között',
    points: 4,
    problem: `Az $e$ és $f$ párhuzamos egyenesek közül az $e$-n fekszik az $A$ és a $B$ pont, az $f$-en pedig a $C$ pont. Az $AC$ szakasz az $e$ egyenessel a háromszög belseje felé $52^\\circ$-os, a $BC$ szakasz az $e$ egyenessel a háromszög belseje felé $67^\\circ$-os szöget zár be. Határozd meg az $ABC$ háromszög harmadik ($C$-nél lévő) szögét párhuzamos egyenesek szelőszögeinek segítségével, majd add meg a $C$ csúcsnál lévő külső szöget is!`,
    steps: [
      {
        text: `Az $AC$ egyenes szeli az $e \\parallel f$ egyeneseket, ezért a $C$-nél az $f$ egyenessel (az $A$ felőli oldalon) bezárt belső váltószög egyenlő $\\angle CAB$-vel, vagyis $52^\\circ$.`,
      },
      {
        text: `Hasonlóan a $BC$ egyenes szeli az $e \\parallel f$ egyeneseket, ezért a $C$-nél az $f$ egyenessel (a $B$ felőli oldalon) bezárt belső váltószög egyenlő $\\angle CBA$-val, vagyis $67^\\circ$.`,
      },
      {
        text: `A $C$ csúcsnál az $f$ egyenes egyik oldalán ez a három szög együtt egyenesszöget ($180^\\circ$) alkot, így $\\angle ACB = 180^\\circ - 52^\\circ - 67^\\circ = 61^\\circ$.`,
      },
      {
        text: `A $C$ csúcsnál lévő külső szög az $\\angle ACB$ mellékszöge: $180^\\circ - 61^\\circ = 119^\\circ$.`,
      },
    ],
    answer: `$\\angle ACB = 61^\\circ$, a $C$ csúcsnál lévő külső szög **$119^\\circ$**.`,
    scoring: [
      'A váltószögek felismerése ($52^\\circ$ és $67^\\circ$ az $f$ egyenesnél): **1 pont**',
      'Az egyenesszög ($180^\\circ$) felírása a $C$ pontnál: **1 pont**',
      '$\\angle ACB = 61^\\circ$ helyes kiszámítása: **1 pont**',
      'A külső szög ($119^\\circ$) helyes meghatározása: **1 pont**',
    ],
  },

  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Érettségi II. rész – Párhuzamos csatornák, híd és mérőállomás',
    points: 12,
    problem: `Két egyenes, egymással párhuzamos öntözőcsatorna ($e$ és $f$) távolsága $100\\text{ m}$. A két csatornát egy egyenes út ($m$) keresztezi, amely az $e$ csatornával $62^\\circ$-os hegyesszöget zár be.

a) Mekkora hegyes- és tompaszöget zár be az $m$ út az $f$ csatornával? Indokold meg a választ!
b) Az $e$ csatorna partján áll egy $A$ vízmérce. Egy új meteorológiai állomást ($P$) úgy szeretnének elhelyezni, hogy mindkét csatornától egyenlő távolságra legyen, és az $A$ vízmércétől pontosan $130\\text{ m}$ távolságra essen.
   1. Írd le geometriai alakzatokkal mindkét feltétel ponthalmazát!
   2. Hány megfelelő helye van az állomásnak?
   3. Milyen távol van egymástól a két lehetséges helyszín?`,
    steps: [
      {
        text: `**a)** Mivel $e \\parallel f$ és $m$ szelőjük, az egyállású szögek egyenlők, tehát az $m$ út az $f$ csatornával is **$62^\\circ$-os** hegyesszöget zár be. A mellékszöge (és egyben a $62^\\circ$-os szög társszöge) $180^\\circ - 62^\\circ = 118^\\circ$, ez a tompaszög.`,
      },
      {
        text: `**b/1.** Az $e$ és $f$ párhuzamos egyenesektől egyenlő távolságra lévő pontok halmaza a **középvonaluk**: az a velük párhuzamos $g$ egyenes, amely mindkettőtől $\\dfrac{100}{2} = 50\\text{ m}$ távolságban halad közöttük. Az $A$ ponttól $130\\text{ m}$-re lévő pontok halmaza az $A$ középpontú, $r = 130\\text{ m}$ sugarú **körvonal** ($k(A; 130)$).`,
      },
      {
        text: `**b/2.** Mivel $A \\in e$, az $A$ középpont távolsága a $g$ egyenestől $d(A, g) = 50\\text{ m}$. Mivel $50\\text{ m} < 130\\text{ m} = r$, a $g$ egyenes **2 pontban** ($P_1$-ben és $P_2$-ben) metszi a kört → **2 megfelelő helyszín** van.`,
      },
      {
        text: `**b/3.** Jelölje $T$ az $A$ pont merőleges vetületét a $g$ egyenesen ($AT = 50\\text{ m}$). Az $ATP_1$ derékszögű háromszögben $AP_1 = 130\\text{ m}$, ezért Pitagorasz-tétellel:
$$
TP_1 = \\sqrt{130^2 - 50^2} = \\sqrt{16900 - 2500} = \\sqrt{14400} = 120\\text{ m}.
$$
Szimmetria miatt $TP_2 = 120\\text{ m}$ is, tehát a két helyszín távolsága $P_1P_2 = 2 \\cdot 120 = 240\\text{ m}$.`,
      },
    ],
    answer: `a) **$62^\\circ$** és **$118^\\circ$**. b) Középvonal ($50\\text{ m}$-re $e$-től) és $k(A; 130\\text{ m})$ kör; **$2$ megfelelő helyszín**; egymástól való távolságuk **$240\\text{ m}$**.`,
    scoring: [
      'a) A $62^\\circ$-os és $118^\\circ$-os szög megadása helyes indoklással (egyállású / társszögek): **2 pont**',
      'b/1. A két párhuzamostól egyenlő távolságra lévő pontok (középvonal, $50\\text{ m}$): **2 pont**',
      'b/1. Az $A$-tól $130\\text{ m}$-re lévő pontok (körvonal): **1 pont**',
      'b/2. $d(A, g) = 50 < 130$ összevetés és a $2$ megoldás megállapítása: **2 pont**',
      'b/3. A $T$ talppont és az $ATP_1$ derékszögű háromszög felírása: **2 pont**',
      'b/3. $TP_1 = 120\\text{ m}$ kiszámítása és a $P_1P_2 = 240\\text{ m}$ végeredmény: **3 pont**',
    ],
  },

  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt érettségi – Kétirányú bizonyítás és paraméteres ponthalmaz',
    points: 14,
    problem: `a) Bizonyítsd be (mindkét irányban!), hogy a síkban két különböző ponttól, $A$-tól és $B$-től egyenlő távolságra lévő pontok halmaza az $AB$ szakasz felezőmerőlegese ($f$)!
b) Adott az $AB$ szakasz ($AB = 12\\text{ cm}$) és egy $O$ pont, amelynek az $f$ felezőmerőlegestől mért távolsága $5\\text{ cm}$.
   1. Határozd meg az $r > 0$ valós paraméter függvényében, hány olyan $P$ pont van a síkban, amelyre $PA = PB$ és $OP = r$!
   2. Az $r = 13\\text{ cm}$ esetben számítsd ki a kapott pontok távolságát!`,
    steps: [
      {
        text: `**a) 1. irány ($P \\in f \\Rightarrow PA = PB$):** Jelölje $F$ az $AB$ szakasz felezőpontját. Ha $P = F$, akkor $PA = FA = FB = PB$. Ha $P \\neq F$, akkor a $PFA$ és $PFB$ derékszögű háromszögekben $AF = FB$, $PF$ közös oldal, és a közbezárt szögük egyaránt $90^\\circ$, tehát a két háromszög egybevágó (oldal–szög–oldal) $\\Rightarrow PA = PB$.`,
      },
      {
        text: `**a) 2. irány ($PA = PB \\Rightarrow P \\in f$):** Ha $P$ az $AB$ egyenesen fekszik, akkor $PA = PB$ csak $P = F$ esetén teljesül, és $F \\in f$. Ha $P$ nincs rajta az $AB$ egyenesen, akkor a $PAB$ háromszög egyenlő szárú ($PA = PB$). Kössük össze $P$-t az $AB$ oldal $F$ felezőpontjával! A $PFA$ és $PFB$ háromszögekben $PA = PB$, $FA = FB$ és $PF$ közös, tehát egybevágók (3 oldal). Emiatt $\\angle PFA = \\angle PFB$, és mivel mellékszögek, mindkettő $90^\\circ$, vagyis $PF \\perp AB \\Rightarrow P \\in f$.`,
      },
      {
        text: `**b/1.** A keresett pontok $f \\cap k(O; r)$ elemei. Mivel $d(O, f) = 5\\text{ cm}$:
- ha $0 < r < 5\\text{ cm}$: a kör nem éri el $f$-et → **$0$ megoldás**;
- ha $r = 5\\text{ cm}$: a kör érinti $f$-et → **$1$ megoldás**;
- ha $r > 5\\text{ cm}$: a kör két pontban metszi $f$-et → **$2$ megoldás**.`,
      },
      {
        text: `**b/2.** Ha $r = 13\\text{ cm}$ és $T$ az $O$ pont merőleges vetülete $f$-re ($OT = 5\\text{ cm}$), akkor az $OTP_1$ derékszögű háromszögben $TP_1 = \\sqrt{13^2 - 5^2} = \\sqrt{144} = 12\\text{ cm}$, tehát $P_1P_2 = 2 \\cdot 12 = 24\\text{ cm}$.`,
      },
    ],
    answer: `a) Lásd a kétirányú bizonyítást. b/1. $0 < r < 5$: $0$; $r = 5$: $1$; $r > 5$: $2$ megoldás. b/2. **$24\\text{ cm}$**.`,
    scoring: [
      'a) 1. irány ($P \\in f \\Rightarrow PA = PB$) hibátlan igazolása (beleértve $P = F$-et): **3 pont**',
      'a) 2. irány ($PA = PB \\Rightarrow P \\in f$) hibátlan igazolása egybevágósággal és mellékszögekkel: **4 pont**',
      'b/1. A két ponthalmaz ($f$ és $k(O; r)$) azonosítása: **1 pont**',
      'b/1. A teljes esetszétválasztás ($r < 5$, $r = 5$, $r > 5$): **3 pont**',
      'b/2. Pitagorasz-tétel felírása, $TP_1 = 12\\text{ cm}$ és $P_1P_2 = 24\\text{ cm}$: **3 pont**',
    ],
  },

  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt érettségi – Szögfelezőpár és kör metszéspontjainak diszkussziója',
    points: 16,
    problem: `Az $e$ és $f$ egyenesek az $O$ pontban metszik egymást, és $60^\\circ$-os szöget zárnak be. Az $e$ egyenesen kijelölünk egy $A$ pontot úgy, hogy $OA = 12\\text{ cm}$.

a) Add meg a sík azon $P$ pontjainak $H$ halmazát, amelyek $e$-től és $f$-től egyenlő távolságra vannak, és bizonyítsd be, hogy $H$ két egymásra merőleges egyenes uniója!
b) Számítsd ki az $A$ pont távolságát $H$ mindkét egyenesétől!
c) Az $r > 0$ valós paraméter függvényében határozd meg, hány olyan $P \\in H$ pont van a síkban, amelyre $AP = r$!`,
    steps: [
      {
        text: `**a)** A két metsző egyenes két $60^\\circ$-os és két $120^\\circ$-os szögtartományt alkot. A tőlük egyenlő távolságra lévő pontok halmaza $H = s_1 \\cup s_2$, ahol $s_1$ a $60^\\circ$-os szögek, $s_2$ pedig a $120^\\circ$-os szögek szögfelező egyenese. Az $s_1$ és $s_2$ közötti szög $\\dfrac{60^\\circ}{2} + \\dfrac{120^\\circ}{2} = 30^\\circ + 60^\\circ = 90^\\circ$, tehát $s_1 \\perp s_2$.`,
      },
      {
        text: `**b)** Mivel $\\angle(e, s_1) = 30^\\circ$ és $OA = 12\\text{ cm}$, az $A$-ból $s_1$-re bocsátott merőleges ($AT_1$) egy $30^\\circ$–$60^\\circ$–$90^\\circ$-os derékszögű háromszög rövidebb befogója:
$$
d(A, s_1) = OA \\cdot \\sin 30^\\circ = 12 \\cdot \\frac{1}{2} = 6\\text{ cm}.
$$
Hasonlóan $\\angle(e, s_2) = 60^\\circ$, ezért:
$$
d(A, s_2) = OA \\cdot \\sin 60^\\circ = 12 \\cdot \\frac{\\sqrt{3}}{2} = 6\\sqrt{3}\\text{ cm} \\approx 10{,}39\\text{ cm}.
$$`,
      },
      {
        text: `**c)** A keresett pontok a $k(A; r)$ kör és $s_1 \\cup s_2$ metszéspontjai. Különösen fontos figyelni az $O = s_1 \\cap s_2$ közös pontra, amely pontosan $OA = 12\\text{ cm}$ távolságra van $A$-tól!
- $0 < r < 6$: a kör egyik egyenest sem éri el → **$0$ pont**.
- $r = 6$: a kör érinti $s_1$-et, $s_2$-t nem éri el → **$1$ pont**.
- $6 < r < 6\\sqrt{3}$: a kör $s_1$-et 2 pontban metszi, $s_2$-t nem éri el → **$2$ pont**.
- $r = 6\\sqrt{3}$: $s_1$-et 2 pontban metszi (egyik sem $O$), $s_2$-t 1 pontban érinti → **$3$ pont**.
- $6\\sqrt{3} < r < 12$: mindkét egyenest 2-2 pontban metszi, és $O$ a körön kívül van → **$4$ pont**.
- $r = 12$: mindkét egyenest 2-2 pontban metszi, de az egyik metszéspont mindkét egyenesen **maga az $O$ pont**, így $2 + 2 - 1 = 3$ különböző pontot kapunk → **$3$ pont**!
- $r > 12$: $O$ a kör belsejében van, így a $2 + 2$ metszéspont mind különböző → **$4$ pont**.`,
      },
    ],
    answer: `a) $H = s_1 \\cup s_2$, $s_1 \\perp s_2$. b) $d(A, s_1) = 6\\text{ cm}$, $d(A, s_2) = 6\\sqrt{3}\\text{ cm}$. c) $0$ ($r < 6$); $1$ ($r = 6$); $2$ ($6 < r < 6\\sqrt{3}$); $3$ ($r = 6\\sqrt{3}$ vagy $r = 12$); $4$ ($6\\sqrt{3} < r < 12$ vagy $r > 12$).`,
    scoring: [
      'a) Mindkét szögfelező egyenes megadása és a merőlegesség bizonyítása ($30^\\circ + 60^\\circ = 90^\\circ$): **3 pont**',
      'b) $d(A, s_1) = 6\\text{ cm}$ és $d(A, s_2) = 6\\sqrt{3}\\text{ cm}$ pontos kiszámítása: **4 pont**',
      'c) Az $r < 6$, $r = 6$, $6 < r < 6\\sqrt{3}$ és $r = 6\\sqrt{3}$ esetek helyes megadása: **4 pont**',
      'c) Az $r = 12$ egybeesési eset ($O \\in s_1 \\cap s_2 \\cap k$) felismerése és a $3$ pont indoklása: **3 pont**',
      'c) A $6\\sqrt{3} < r < 12$ és $r > 12$ esetek ($4$ pont) helyes lezárása: **2 pont**',
    ],
  },

  {
    type: 'link',
    target: 'theory',
    body: `Elakadtál egy tételnél vagy ponthalmaznál? Ugorj vissza a **Tananyag** fülre az ábrákhoz és összefoglalókhoz!`,
  },
];
