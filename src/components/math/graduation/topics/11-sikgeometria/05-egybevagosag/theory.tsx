import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  AxialReflectionFigure,
  CentralReflectionFigure,
  CongruenceProofFigure,
  RotationFigure,
  SymmetryShapesFigure,
  TranslationFigure,
  TriangleCongruenceCasesFigure,
  TwoReflectionsCompositionFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 11.5 Egybevágósági transzformációk, szimmetria – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const egybevagosagTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `Az egybevágósági transzformációk és a szimmetria a középszintű érettségi **I. részének** állandó, 2–4 pontos vendégei: pontok tükörképe vagy elforgatottja koordináta-rendszerben, síkidomok és betűk/ábrák szimmetriatengelyeinek és középpontjainak száma, illetve két háromszög egybevágóságának eldöntése. A **II. részben** a háromszögek egybevágósága és a tengelyes/középpontos szimmetria gyakran rejtett segédeszköz egy-egy szög- vagy oldalszámításnál (pl. egyenlő szárú háromszög, deltoid, húrtrapéz, paralelogramma).`,
    typicalTasks: [
      'Adott a $P(3; -5)$ pont. Mik a koordinátái az $x$-tengelyre, az $y$-tengelyre és az origóra vonatkozó tükörképének?',
      'Hány szimmetriatengelye van egy téglalapnak, egy rombusznak, egy szabályos hatszögnek, illetve egy paralelogrammának? Melyek középpontosan szimmetrikusak?',
      'Egy $ABC$ háromszögben $AB = 7\\text{ cm}$, $AC = 5\\text{ cm}$, $\\angle BAC = 40^\\circ$. Egybevágó-e vele az a $DEF$ háromszög, amelyben $DE = 7\\text{ cm}$, $DF = 5\\text{ cm}$, $\\angle DEF = 40^\\circ$?',
      'Az $A(2; 1)$ pontot eltoljuk a $\\vec{v}(4; -3)$ vektorral, majd az origó körül $+90^\\circ$-kal elforgatjuk. Hol lesz a képpont?',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a középszint teljes anyaga mellett két komoly többlet jelenik meg: a **transzformációk egymás utáni alkalmazása (kompozíciója)** — különösen két tengelyes tükrözés és két középpontos tükrözés eredménye, valamint az **irányítástartás** fogalma —, és az **egybevágóság alkalmazása geometriai bizonyításokban** (pl. paralelogramma, egyenlő szárú háromszög, négyzetre írt háromszögek, $60^\\circ$-os elforgatásos trükkök). A transzformációk kompozíciója és a háromszögek egybevágóságának alapesetei a **szóbeli érettségin** is hálás, jól strukturálható tételek.`,
    typicalTasks: [
      'Két párhuzamos egyenes távolsága $5\\text{ cm}$. Milyen egyetlen transzformációval helyettesíthető a rájuk vonatkozó két egymás utáni tengelyes tükrözés?',
      'Két metsző egyenes $35^\\circ$-os szöget zár be egymással. Mekkora szögű elforgatást kapunk, ha egy pontot előbb az egyik, majd a másik egyenesre tükrözünk?',
      'Igazold háromszögek egybevágóságával, hogy egy paralelogramma átlói felezik egymást!',
      'Egy $ABCD$ négyzet $BC$ és $CD$ oldalán kijelöljük az $E$ és $F$ pontokat úgy, hogy $BE = CF$. Bizonyítsd be, hogy $AE = BF$ és $AE \\perp BF$!',
    ],
  },
  {
    type: 'text',
    body: `Két síkidom akkor **egybevágó**, ha az egyiket — torzítás, nyújtás és zsugorítás nélkül — pontosan rá tudjuk fektetni a másikra. A matematikában ezt a „mozgatást” az **egybevágósági transzformációk** írják le: a tengelyes tükrözés, a középpontos tükrözés, az eltolás és az elforgatás. Ha átlátod a tulajdonságaikat és a háromszögek egybevágóságának négy alapesetét, egyszerre nyersz biztos pontokat a koordinátás feladatokban, a szimmetriás kérdésekben és a bizonyításokban is.`,
  },

  // ── 1. Egybevágóság és egybevágósági transzformációk ─────────
  { type: 'section', title: 'Egybevágóság és egybevágósági transzformációk' },
  {
    type: 'definition',
    term: 'Egybevágósági transzformáció (távolságtartó leképezés)',
    body: `A sík egy önmagára való kölcsönösen egyértelmű leképezését **egybevágósági transzformációnak** nevezzük, ha **távolságtartó**, azaz bármely két $A, B$ pontra és azok $A', B'$ képpontjára teljesül:
$$
A'B' = AB.
$$
Két alakzatot **egybevágónak** nevezünk (jelölése: $\\mathcal{F}_1 \\cong \\mathcal{F}_2$), ha létezik olyan egybevágósági transzformáció, amely az egyiket a másikba viszi át.`,
  },
  {
    type: 'rule',
    title: 'Az egybevágósági transzformációk közös tulajdonságai',
    body: `Minden egybevágósági transzformáció:
- **távolságtartó** (szakasz képe vele egyenlő hosszúságú szakasz),
- **egyenességtartó** (egyenes képe egyenes, félegyenes képe félegyenes),
- **szögtartó** (szög képe vele egyenlő nagyságú szög),
- **párhuzamosság- és merőlegességtartó**,
- **terület- és kerülettartó** (a kép alakzat területe és kerülete megegyezik az eredetiével),
- **körtartó** (kör képe vele egyenlő sugarú kör, és a középpont képe a képkör középpontja).`,
  },
  {
    type: 'definition',
    term: 'Fixpont és fixegyenes',
    body: `Egy transzformáció **fixpontja** az olyan $P$ pont, amelynek képe önmaga: $P' = P$. **Fixegyenes** az olyan $e$ egyenes, amelynek képe önmaga ($e' = e$) — figyelem: a fixegyenes pontjainak nem kell egyenként fixpontoknak lenniük, elég, ha az egyenes egésze önmagába képződik!`,
  },
  {
    type: 'tip',
    title: 'Fixpont-e minden pont a fixegyenesen?',
    body: `Nem feltétlenül! Egy **tengelyes tükrözésnél** maga a $t$ tengely pontonként fix (minden pontja fixpont), de a tengelyre merőleges egyenesek is **fixegyenesek**, pedig csak a tengellyel való metszéspontjuk fixpont, a többi pontjuk helyet cserél az egyenes két oldalán.`,
  },

  // ── 2. Tengelyes tükrözés ────────────────────────────────────
  { type: 'section', title: 'Tengelyes tükrözés' },
  {
    type: 'definition',
    term: 'Tengelyes tükrözés',
    body: `Adott a síkban egy $t$ egyenes (a **tükrözés tengelye**). A $t$ tengelyre vonatkozó tükrözés:
- minden $P \\in t$ ponthoz önmagát rendeli ($P' = P$),
- minden $P \\notin t$ ponthoz azt a $P'$ pontot rendeli, amelyre a $t$ egyenes a $PP'$ szakasz **felezőmerőlegese** (tehát $t \\perp PP'$, és a talppont felezi $PP'$-t).`,
  },
  {
    type: 'figure',
    figure: <AxialReflectionFigure />,
    caption: 'Tengelyes tükrözés a t tengelyre: az összekötő szakaszok merőlegesek a tengelyre, felezőpontjuk a tengelyen van, a körüljárás pedig megfordul.',
  },
  {
    type: 'rule',
    title: 'A tengelyes tükrözés tulajdonságai és koordinátaképletei',
    body: `- **Fixpontjai:** pontosan a $t$ tengely pontjai.
- **Fixegyenesei:** a $t$ tengely és a $t$-re merőleges összes egyenes.
- **Önmagának inverze:** ha kétszer egymás után tükrözünk ugyanarra a $t$ tengelyre, minden pont visszajut a helyére (identitás).
- **Irányításváltó:** a csúcsok körüljárási iránya megfordul (az óramutatóval ellentétes körüljárás óramutatóval egyezőbe megy át).

| Tükrözés tengelye | $P(x; y)$ pont képe $P'$ |
| :--- | :---: |
| $x$-tengely ($y = 0$) | $(x; -y)$ |
| $y$-tengely ($x = 0$) | $(-x; y)$ |
| $y = x$ egyenes (első negyed szögfelezője) | $(y; x)$ |
| $y = -x$ egyenes | $(-y; -x)$ |
| $x = a$ függőleges egyenes | $(2a - x; y)$ |
| $y = b$ vízszintes egyenes | $(x; 2b - y)$ |`,
  },
  {
    type: 'tip',
    title: 'Gyors ellenőrzés függőleges/vízszintes tengelynél',
    body: `Ha $P(x; y)$-t az $x = a$ egyenesre tükrözöd, az $x$-koordináták átlaga mindig $a$: $\\dfrac{x + x'}{2} = a \\implies x' = 2a - x$. Ugyanígy $y = b$ esetén $y' = 2b - y$. Ezt felezőpont-képletből 2 másodperc alatt visszakapod, nem kell bemagolni!`,
  },

  // ── 3. Középpontos tükrözés ──────────────────────────────────
  { type: 'section', title: 'Középpontos tükrözés' },
  {
    type: 'definition',
    term: 'Középpontos tükrözés',
    body: `Adott a síkban egy $O$ pont (a **tükrözés középpontja**). Az $O$ pontra vonatkozó középpontos tükrözés:
- az $O$ ponthoz önmagát rendeli ($O' = O$),
- minden $P \\neq O$ ponthoz azt a $P'$ pontot rendeli, amelyre $O$ a $PP'$ szakasz **felezőpontja** ($OP = OP'$, és $O$ a $PP'$ szakaszon van).`,
  },
  {
    type: 'figure',
    figure: <CentralReflectionFigure />,
    caption: 'Középpontos tükrözés az O pontra: minden összekötő szakaszt az O pont felez, a transzformáció megegyezik a 180°-os elforgatással.',
  },
  {
    type: 'rule',
    title: 'A középpontos tükrözés tulajdonságai és koordinátaképletei',
    body: `- **Fixpontja:** egyetlen fixpontja van, maga az $O$ középpont.
- **Fixegyenesei:** az $O$ ponton átmenő összes egyenes.
- **Egyenes képe:** minden egyenes képe az eredeti egyenessel **párhuzamos** ($e' \\parallel e$).
- **Megegyezik az $O$ körüli $180^\\circ$-os elforgatással**, ezért **irányítástartó**!
- **Önmagának inverze:** kétszer ugyanarra az $O$ pontra tükrözve visszakapjuk az eredeti alakzatot.
- **Koordinátákban:**
  - Origóra ($O(0; 0)$) tükrözve: $P(x; y) \\mapsto P'(-x; -y)$.
  - Általános $O(x_0; y_0)$ pontra tükrözve (mivel $O$ a $PP'$ felezőpontja):
$$
P'(2x_0 - x;\\; 2y_0 - y).
$$`,
  },
  {
    type: 'tip',
    title: 'Felezőpont-próbával 1 másodperc alatt ellenőrizheted!',
    body: `Ha kiszámoltad $P$ tükörképét az $O(x_0; y_0)$ középpontra, azonnal ellenőrizd: $P$ és $P'$ koordinátáinak **számtani közepe** pontosan $O$ kell legyen ($\\frac{x + x'}{2} = x_0$, $\\frac{y + y'}{2} = y_0$). Ha stimmel, biztosan nem rontottál előjelet!`,
  },

  // ── 4. Eltolás ───────────────────────────────────────────────
  { type: 'section', title: 'Eltolás' },
  {
    type: 'definition',
    term: 'Eltolás vektorral',
    body: `Adott a síkban egy $\\vec{v}$ vektor. A $\\vec{v}$ vektorral való **eltolás** minden $P$ ponthoz azt a $P'$ pontot rendeli, amelyre $\\overrightarrow{PP'} = \\vec{v}$.`,
  },
  {
    type: 'figure',
    figure: <TranslationFigure />,
    caption: 'Eltolás a v vektorral: minden pont párhuzamosan és egyenlő távolsággal mozdul el, az alakzat nem fordul el.',
  },
  {
    type: 'rule',
    title: 'Az eltolás tulajdonságai és koordinátaképlete',
    body: `Ha $\\vec{v} \\neq \\vec{0}$ (nem nullvektor):
- **Fixpontja:** **nincs** fixpontja!
- **Fixegyenesei:** a $\\vec{v}$ vektorral párhuzamos összes egyenes.
- **Egyenes képe:** minden egyenes képe az eredetivel **párhuzamos** ($e' \\parallel e$).
- **Irányítástartó**, inverze a $-\\vec{v}$ vektorral való eltolás.
- **Koordinátákban:** $\\vec{v}(v_1; v_2)$ esetén
$$
P(x; y) \\mapsto P'(x + v_1;\\; y + v_2).
$$`,
  },
  {
    type: 'tip',
    title: 'Kör és sokszög eltolása: elég a középpontot vagy a csúcsokat eltolni!',
    body: `Mivel az eltolás távolság- és körtartó, egy $r$ sugarú, $K(x_0; y_0)$ középpontú kör képe a $\\vec{v}(v_1; v_2)$ vektorral való eltolás során az **ugyanolyan $r$ sugarú**, $K'(x_0 + v_1;\\; y_0 + v_2)$ középpontú kör! Ugyanígy egy háromszög vagy négyszög képéhez elég a csúcsait eltolni.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Mi a $P(4; -3)$ pont képe az $x$-tengelyre való tengelyes tükrözés során?`,
        options: ['$(-4; -3)$', '$(4; 3)$', '$(-4; 3)$', '$(-3; 4)$'],
        correct: 1,
        feedback: `Az $x$-tengelyre tükrözve az $x$-koordináta marad, az $y$-koordináta ellentettjére vált: $(4; 3)$.`,
      },
      {
        question: `Mi a $P(2; -5)$ pont képe a $K(1; 3)$ pontra való középpontos tükrözésnél?`,
        options: ['$(0; 11)$', '$(3; -2)$', '$(-2; 5)$', '$(0; 1)$'],
        correct: 0,
        feedback: `A $P'(2x_0 - x;\\; 2y_0 - y)$ képlettel: $x' = 2 \\cdot 1 - 2 = 0$, $y' = 2 \\cdot 3 - (-5) = 11$, tehát $P'(0; 11)$.`,
      },
      {
        question: `Melyik egybevágósági transzformációnak **nincs** egyetlen fixpontja sem (nem elfajuló esetben)?`,
        options: ['Tengelyes tükrözés', 'Középpontos tükrözés', 'Eltolás ($\\vec{v} \\neq \\vec{0}$)', 'Elforgatás ($\\alpha = 90^\\circ$)'],
        correct: 2,
        feedback: `A nem nullvektorral való eltolás minden pontot elmozdít, ezért nincs fixpontja. (A tükrözésnek egész tengelye, a középpontos tükrözésnek és a forgatásnak a középpontja fix.)`,
      },
    ],
  },

  // ── 5. Elforgatás ────────────────────────────────────────────
  { type: 'section', title: 'Elforgatás' },
  {
    type: 'definition',
    term: 'Elforgatás középpont és szög alapján',
    body: `Adott a síkban egy $O$ pont (a **forgatás középpontja**) és egy $\\alpha$ irányított szög (a **forgatás szöge**). Az $O$ körüli $\\alpha$ szögű elforgatás:
- az $O$ ponthoz önmagát rendeli ($O' = O$),
- minden $P \\neq O$ ponthoz azt a $P'$ pontot rendeli, amelyre $OP' = OP$, és az $\\overrightarrow{OP}$ félegyenestől az $\\overrightarrow{OP'}$ félegyenesig mért irányított szög $\\alpha$.
A matematikában a **pozitív forgásirány** az **óramutató járásával ellentétes**, a **negatív** az **óramutató járásával megegyező** irány.`,
  },
  {
    type: 'figure',
    figure: <RotationFigure />,
    caption: 'Elforgatás O körül +90°-kal (óramutatóval ellentétes irányban): OA = OA′ és az AOA′ szög derékszög.',
  },
  {
    type: 'rule',
    title: 'Az elforgatás tulajdonságai és speciális koordinátaképletei',
    body: `Ha $\\alpha$ nem $360^\\circ$ többszöröse:
- **Fixpontja:** egyetlen fixpontja van, az $O$ középpont.
- **Fixegyenesei:** ha $\\alpha = 180^\\circ$, akkor az $O$-n átmenő minden egyenes (ez a középpontos tükrözés); minden más szög esetén **nincs fixegyenese**!
- **Irányítástartó**, inverze az $O$ körüli $-\\alpha$ szögű elforgatás.
- **Origó körüli nevezetes elforgatások** $P(x; y)$ pontra:

| Forgatási szög (origó körül) | $P(x; y)$ képe $P'$ |
| :--- | :---: |
| $+90^\\circ$ (óramutatóval ellentétes) | $(-y; x)$ |
| $-90^\\circ$ (óramutatóval egyező, azaz $+270^\\circ$) | $(y; -x)$ |
| $180^\\circ$ (középpontos tükrözés $O$-ra) | $(-x; -y)$ |`,
  },
  {
    type: 'tip',
    title: 'Hogyan ne keverd össze a +90° és −90° képletét?',
    body: `Próbáld ki fejben a $(1; 0)$ ponton (a pozitív $x$-tengelyen)! Ha $+90^\\circ$-kal (óramutatóval ellentétesen, felfelé) elforgatod, a pozitív $y$-tengelyre, a $(0; 1)$ pontba jut. Csak a $(-y; x)$ képlet ad $(1; 0) \\mapsto (0; 1)$-et! Ha $-90^\\circ$-kal (lefelé) forgatod, $(0; -1)$-be jut — ezt a $(y; -x)$ adja.`,
  },

  // ── 6. Tengelyesen és középpontosan szimmetrikus alakzatok ───
  { type: 'section', title: 'Tengelyesen és középpontosan szimmetrikus alakzatok' },
  {
    type: 'definition',
    term: 'Tengelyes és középpontos szimmetria',
    body: `Egy alakzat **tengelyesen szimmetrikus**, ha létezik olyan $t$ egyenes (**szimmetriatengely**), amelyre az alakzatot tükrözve önmagát kapjuk vissza.
Egy alakzat **középpontosan szimmetrikus**, ha létezik olyan $O$ pont (**szimmetriaközéppont**), amelyre az alakzatot tükrözve önmagát kapjuk vissza.`,
  },
  {
    type: 'figure',
    figure: <SymmetryShapesFigure />,
    caption: 'A legfontosabb speciális négyszögek szimmetriatengelyei (szaggatott) és szimmetriaközéppontjai (O). Figyeld meg a paralelogrammát: középpontosan szimmetrikus, de NEM tengelyesen!',
  },
  {
    type: 'rule',
    title: 'Nevezetes síkidomok szimmetriái (érettségi alaplista)',
    body: `| Síkidom | Szimmetriatengelyek száma | Középpontosan szimmetrikus? |
| :--- | :---: | :---: |
| Szabályos háromszög | $3$ | Nem |
| Egyenlő szárú (nem szabályos) háromszög | $1$ | Nem |
| Általános paralelogramma | $0$ | **Igen** (átlók metszéspontja) |
| Téglalap (nem négyzet) | $2$ (oldalfelező merőlegesek) | **Igen** |
| Rombusz (nem négyzet) | $2$ (átlók egyenesei) | **Igen** |
| Négyzet | $4$ | **Igen** |
| Húrtrapéz (nem téglalap) | $1$ (alapok felezőmerőlegese) | Nem |
| Deltoid (nem rombusz) | $1$ (szimmetriaátló) | Nem |
| Szabályos $n$-szög ($n$ páratlan) | $n$ | **Nem** |
| Szabályos $n$-szög ($n$ páros) | $n$ | **Igen** |
| Kör | végtelen sok (minden átmérő egyenese) | **Igen** (középpont) |`,
  },
  {
    type: 'tip',
    title: 'Két merőleges tengely mindig ad középpontos szimmetriát!',
    body: `Ha egy alakzatnak van **két egymásra merőleges** szimmetriatengelye (mint a téglalapnak, a rombusznak, a négyzetnek vagy a szabályos hatszögnek), akkor automatikusan **középpontosan is szimmetrikus** a két tengely metszéspontjára! (Hiszen két merőleges tengelyre való tükrözés egymás után $2 \\cdot 90^\\circ = 180^\\circ$-os elforgatás.)`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Mi a $P(3; 2)$ pont képe az origó körüli $+90^\\circ$-os (óramutatóval ellentétes) elforgatás során?`,
        options: ['$(2; -3)$', '$(-2; 3)$', '$(-3; -2)$', '$(3; -2)$'],
        correct: 1,
        feedback: `Origó körüli $+90^\\circ$-os elforgatásnál $(x; y) \\mapsto (-y; x)$, tehát $(3; 2) \\mapsto (-2; 3)$.`,
      },
      {
        question: `Az alábbi négyszögek közül melyik **középpontosan szimmetrikus**, de általában **nem** tengelyesen szimmetrikus?`,
        options: ['Húrtrapéz', 'Deltoid', 'Paralelogramma', 'Rombusz'],
        correct: 2,
        feedback: `Az általános paralelogrammának van szimmetriaközéppontja (az átlók metszéspontja), de 0 szimmetriatengelye van.`,
      },
      {
        question: `Hány szimmetriatengelye van egy szabályos ötszögnek, és középpontosan szimmetrikus-e?`,
        options: ['5 tengely, igen', '5 tengely, nem', '10 tengely, igen', '0 tengely, nem'],
        correct: 1,
        feedback: `A szabályos $n$-szögnek $n$ szimmetriatengelye van ($n = 5$), és mivel $5$ páratlan, **nem** középpontosan szimmetrikus.`,
      },
    ],
  },

  // ── 7. Háromszögek egybevágóságának alapesetei ───────────────
  { type: 'section', title: 'Háromszögek egybevágóságának alapesetei' },
  {
    type: 'text',
    body: `Két háromszög egybevágóságához nem kell mind a 3 oldaluk és mind a 3 szögük egyenlőségét ellenőrizni: elég **három megfelelő adat** egyenlősége — de nem akármelyik háromé! A következő négy alapeset az egész síkgeometria legfontosabb eszköztára.`,
  },
  {
    type: 'rule',
    title: 'A háromszögek egybevágóságának négy alapesete',
    body: `Két háromszög egybevágó, ha megegyezik:
1. **Oldal–oldal–oldal (o–o–o):** mindhárom megfelelő oldaluk hossza.
2. **Oldal–szög–oldal (o–sz–o):** két oldaluk és az ezek által **közbezárt** szögük.
3. **Szög–oldal–szög (sz–o–sz):** egy oldaluk és két megfelelő szögük (mivel a belső szögek összege $180^\\circ$, ha bármely két szög egyenlő, akkor a harmadik is egyenlő, tehát az oldalon fekvő két szög is!).
4. **Két oldal és a nagyobbikkal szemközti szög (o–o–sz):** két oldaluk és a **nagyobbik oldallal szemközti** szögük.`,
  },
  {
    type: 'figure',
    figure: <TriangleCongruenceCasesFigure />,
    caption: 'A háromszögek egybevágóságának 4 alapesete. Vigyázat: a 4. esetben kötelező, hogy a megadott szög a NAGYOBBIK oldallal szemben legyen!',
  },
  {
    type: 'rule',
    title: 'Mikor NEM elég 3 adat? (Két klasszikus ellenpélda)',
    body: `- **Három szög egyenlősége (sz–sz–sz):** ez csak **hasonlóságot** garantál, egybevágóságot nem! (Egy $3\\text{ cm}$ oldalú és egy $10\\text{ cm}$ oldalú szabályos háromszögnek minden szöge $60^\\circ$, mégsem egybevágók.)
- **Két oldal és a kisebbikkel szemközti szög:** két különböző háromszög is létezhet ugyanazokkal az adatokkal (az egyik hegyesszögű, a másik tompaszögű a nagyobbik oldallal szemközti csúcsnál).`,
  },
  {
    type: 'rule',
    title: 'Derékszögű háromszögek egybevágósága (elég 2 adat!)',
    body: `Mivel a derékszög ($90^\\circ$) már eleve adott (és egyben a háromszög **legnagyobb szöge**, amely az átfogóval szemben van), két derékszögű háromszög egybevágó, ha megegyezik:
- a **két befogójuk** (o–sz–o, hiszen közbezárt szögük $90^\\circ$),
- az **átfogójuk és egyik befogójuk** (o–o–sz, hiszen a $90^\\circ$ a nagyobbik oldallal, az átfogóval szemben van!),
- az **átfogójuk és egyik hegyesszögük** (sz–o–sz),
- **egyik befogójuk és egy megfelelő hegyesszögük** (sz–o–sz).`,
  },
  {
    type: 'tip',
    title: 'Ügyelj a csúcsok sorrendjére az egybevágóság jelölésében!',
    body: `Ha azt írod, hogy $\\triangle ABC \\cong \\triangle DEF$, az azt jelenti, hogy $A \\leftrightarrow D$, $B \\leftrightarrow E$ és $C \\leftrightarrow F$ felel meg egymásnak (tehát $AB = DE$, $BC = EF$, $AC = DF$, $\\angle A = \\angle D$ stb.). A helyes sorrend felírása fél győzelem, mert azonnal leolvasható belőle, melyik oldal melyikkel egyenlő!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Két háromszög két-két oldala $6\\text{ cm}$ és $9\\text{ cm}$. Melyik szög egyenlősége garantálja **biztosan** az egybevágóságot?`,
        options: [
          'A $6\\text{ cm}$-es oldallal szemközti szög',
          'A $9\\text{ cm}$-es oldallal szemközti szög',
          'Bármelyik szögük',
          'Egyik sem',
        ],
        correct: 1,
        feedback: `A 4. alapeset szerint két oldal és a **nagyobbikkal** ($9\\text{ cm}$) szemközti szög egyenlősége garantálja az egybevágóságot (vagy a közbezárt szög).`,
      },
      {
        question: `Ha két háromszög minden szöge páronként egyenlő, akkor a két háromszög biztosan…`,
        options: ['egybevágó', 'egyenlő területű', 'hasonló (de nem feltétlenül egybevágó)', 'derékszögű'],
        correct: 2,
        feedback: `A három szög egyenlősége csak hasonlóságot ad; egybevágósághoz legalább egy megfelelő oldal egyenlősége is kell.`,
      },
      {
        question: `Egy $ABC$ és egy $DEF$ háromszögben $AB = DE = 8\\text{ cm}$, $\\angle A = \\angle D = 50^\\circ$ és $\\angle C = \\angle F = 70^\\circ$. Egybevágó-e a két háromszög?`,
        options: [
          'Nem, mert a szögek nem az adott oldalon fekszenek',
          'Igen, a szög–oldal–szög alapeset alapján',
          'Csak akkor, ha $AC = DF$',
          'Nem dönthető el',
        ],
        correct: 1,
        feedback: `Mivel a háromszög belső szögeinek összege $180^\\circ$, $\\angle B = \\angle E = 180^\\circ - 50^\\circ - 70^\\circ = 60^\\circ$, így az $AB = DE$ oldalon fekvő két szög is megegyezik (sz–o–sz).`,
      },
    ],
  },

  // ── 8. Irányítástartó és irányításváltó transzformációk (EMELT) ──
  { type: 'section', levels: EMELT, title: 'Irányítástartó és irányításváltó transzformációk' },
  {
    type: 'definition',
    levels: EMELT,
    term: 'Körüljárási irány és irányítástartás',
    body: `Egy nem elfajuló $ABC$ háromszög csúcsainak $A \\to B \\to C$ sorrendje vagy **pozitív** (óramutatóval ellentétes), vagy **negatív** (óramutatóval egyező) körüljárású. Egy egybevágósági transzformáció **irányítástartó**, ha minden háromszög körüljárási irányát megőrzi, és **irányításváltó**, ha megfordítja.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'A síkbeli egybevágóságok osztályozása irányítás szerint',
    body: `| Csoport | Alaptranszformációk | Előállítás tengelyes tükrözésekkel |
| :--- | :--- | :--- |
| **Irányítástartó** | identitás, eltolás, elforgatás (benne a középpontos tükrözés) | **páros** számú (0 vagy 2) tengelyes tükrözés |
| **Irányításváltó** | tengelyes tükrözés, csúszva tükrözés | **páratlan** számú (1 vagy 3) tengelyes tükrözés |

**Fontos tétel (síkon):** a sík minden egybevágósági transzformációja előállítható **legfeljebb 3 tengelyes tükrözés** egymás utáni alkalmazásaként!`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Paritás-trükk: egyből látod a kompozíció típusát!',
    body: `Ha két transzformációt egymás után végzel el, az irányítástartás úgy viselkedik, mint az előjelszorzás ($+1$ = irányítástartó, $-1$ = irányításváltó):
- irányításváltó $\\circ$ irányításváltó $=$ **irányítástartó** (pl. két tengelyes tükrözés $=$ eltolás vagy elforgatás!),
- irányítástartó $\\circ$ irányításváltó $=$ **irányításváltó** (pl. eltolás és tengelyes tükrözés $=$ csúszva tükrözés vagy tengelyes tükrözés).`,
  },

  // ── 9. Két tengelyes tükrözés egymás után (EMELT) ────────────
  { type: 'section', levels: EMELT, title: 'Két tengelyes tükrözés egymás után' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Két párhuzamos tengelyre való tükrözés',
    body: `Ha egy alakzatot előbb a $t_1$, majd a vele **párhuzamos** $t_2$ tengelyre tükrözünk ($t_1 \\parallel t_2$, távolságuk $d$), akkor az eredmény egy **eltolás**:
- az eltolás iránya **merőleges** a két tengelyre, és $t_1$-től $t_2$ felé mutat,
- az eltolás vektorának hossza a tengelyek távolságának **kétszerese**:
$$
\\lvert \\vec{v} \\rvert = 2d.
$$
Figyelem: ha megcseréljük a sorrendet (előbb $t_2$, majd $t_1$), akkor az **ellentett** $-\\vec{v}$ vektorral való eltolást kapjuk — tehát a két tükrözés **nem felcserélhető** (kivéve $t_1 = t_2$)!`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Két metsző tengelyre való tükrözés',
    body: `Ha $t_1$ és $t_2$ az $O$ pontban metszik egymást, és a $t_1$-től $t_2$-ig mért irányított szög $\\varphi$, akkor az előbb $t_1$-re, majd $t_2$-re való tükrözés eredménye az **$O$ pont körüli $2\\varphi$ szögű elforgatás**!
- **Speciális eset ($t_1 \\perp t_2$, azaz $\\varphi = 90^\\circ$):** az eredmény $2 \\cdot 90^\\circ = 180^\\circ$-os elforgatás, vagyis **középpontos tükrözés az $O$ metszéspontra**! Ebben az egyetlen metsző esetben a sorrend **felcserélhető** ($+180^\\circ \\equiv -180^\\circ$).`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <TwoReflectionsCompositionFigure />,
    caption: 'Két tengelyes tükrözés kompozíciója: párhuzamos tengelyeknél 2d vektorral való eltolás (balra), metsző tengelyeknél 2φ szögű elforgatás (jobbra).',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Ellenőrizd egyetlen ponttal a 2d és 2φ irányát!',
    body: `Hogy biztosan ne rontsd el az eltolás vagy a forgatás irányát, válassz egy pontot a **legelső tengelyen** ($P \\in t_1$)! Az első tükrözés fixen hagyja ($P_1 = P$), a második tükrözés pedig átviszi $t_2$ túloldalára ($P_2$). A $P \\to P_2$ elmozdulás azonnal megmutatja a pontos irányt és a $2d$ távolságot (illetve a $2\\varphi$ forgásirányt)!`,
  },

  // ── 10. További transzformáció-kompozíciók (EMELT) ───────────
  { type: 'section', levels: EMELT, title: 'További transzformáció-kompozíciók' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Két középpontos tükrözés és két eltolás egymás után',
    body: `- **Két középpontos tükrözés** (előbb $O_1$-re, majd $O_2$-re): az eredmény **eltolás** a $2\\overrightarrow{O_1O_2}$ vektorral!
  *Bizonyítás koordinátával:* $P \\mapsto P_1 = 2O_1 - P \\mapsto P_2 = 2O_2 - P_1 = 2O_2 - (2O_1 - P) = P + 2(O_2 - O_1) = P + 2\\overrightarrow{O_1O_2}$.
- **Két eltolás** ($\\vec{u}$ majd $\\vec{v}$): az eredmény **eltolás** az $\\vec{u} + \\vec{v}$ vektorral (felcserélhető!).
- **Két azonos középpontú elforgatás** ($O$ körül $\\alpha$, majd $\\beta$ szöggel): az eredmény $O$ körüli $\\alpha + \\beta$ szögű elforgatás (felcserélhető!).
- **Két különböző középpontú elforgatás** ($O_1$ körül $\\alpha$, majd $O_2$ körül $\\beta$):
  - ha $\\alpha + \\beta$ nem $360^\\circ$ többszöröse, akkor egy új $O$ középpont körüli **$\\alpha + \\beta$ szögű elforgatás**,
  - ha $\\alpha + \\beta = 360^\\circ$ (pl. $180^\\circ + 180^\\circ$), akkor **eltolás** (vagy identitás).`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Csúszva tükrözés',
    body: `Ha egy alakzatot egy $t$ tengelyre tükrözünk, majd egy $t$-vel párhuzamos (nem nulla) $\\vec{v}$ vektorral eltolunk, **csúszva tükrözést** kapunk. Irányításváltó, **nincs fixpontja**, egyetlen fixegyenese a $t$ tengely, és ez a két lépés felcserélhető.`,
  },

  // ── 11. Egybevágóság alkalmazása geometriai bizonyításokban (EMELT) ──
  { type: 'section', levels: EMELT, title: 'Egybevágóság alkalmazása geometriai bizonyításokban' },
  {
    type: 'text',
    levels: EMELT,
    body: `Az emelt szintű írásbeli és szóbeli érettségi bizonyítási feladatainak jelentős része arra vezethető vissza, hogy **találunk két egybevágó háromszöget** (vagy egy megfelelő **egybevágósági transzformációt**, pl. $90^\\circ$-os vagy $60^\\circ$-os elforgatást), és ezekből leolvassuk a kívánt szakasz- vagy szögegyenlőséget.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <CongruenceProofFigure />,
    caption: 'Klasszikus egybevágóságos bizonyítás: a paralelogramma szemközti oldalai egyenlők és párhuzamosak, így △AOB ≅ △COD (sz–o–sz), amiből azonnal következik AO = CO és BO = DO.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Bizonyítási recept egybevágósággal (4 biztos lépés)',
    body: `1. **Keresd meg a jelölt háromszögpárt!** Melyik két háromszög tartalmazza a bizonyítandó szakaszokat vagy szögeket?
2. **Gyűjts össze 3 megfelelő adatot** a feladat feltételeiből (közös oldal, egyenlő oldalak, váltószögek, csúcsszögek, derékszögek, szabályos/egyenlő szárú alakzatok).
3. **Nevezd meg pontosan az alapesetet** (o–o–o, o–sz–o, sz–o–sz, vagy o–o–sz a nagyobbik oldallal szemben), és írd fel a csúcsok megfelelő sorrendjében: $\\triangle \\dots \\cong \\triangle \\dots$!
4. **Olvasd le a következményt:** az egybevágó háromszögek megfelelő oldalai és szögei egyenlők.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Szóbeli érettségi tipp: a transzformációs bizonyítás elegáns és gyors!',
    body: `Sok bizonyítást még rövidebben el lehet intézni **egybevágósági transzformációval**! Például egy $ABCD$ négyzet $BC$ és $CD$ oldalán $BE = CF$ esetén a négyzet középpontja körüli $+90^\\circ$-os elforgatás $A$-t $B$-be, $B$-t $C$-be, $E$-t $F$-be viszi — tehát az $AE$ szakasz képe pontosan a $BF$ szakasz! Ebből egyetlen mondattal következik, hogy $AE = BF$ **és** $AE \\perp BF$ (mivel $+90^\\circ$-os elforgatás minden egyenest a rá merőlegesbe visz)!`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `Két párhuzamos egyenes távolsága $d = 4{,}5\\text{ cm}$. Milyen eltolást kapunk, ha egy alakzatot egymás után tükrözünk a két egyenesre?`,
        options: [
          '$4{,}5\\text{ cm}$ hosszú, a tengelyekkel párhuzamos eltolás',
          '$9\\text{ cm}$ hosszú, a tengelyekre merőleges eltolás',
          '$4{,}5\\text{ cm}$ hosszú, a tengelyekre merőleges eltolás',
          '$9\\text{ cm}$ hosszú, a tengelyekkel párhuzamos eltolás',
        ],
        correct: 1,
        feedback: `Párhuzamos tengelyekre való két tükrözés a tengelyekre **merőleges** irányú, $2d = 2 \\cdot 4{,}5 = 9\\text{ cm}$ hosszú eltolás.`,
      },
      {
        question: `Két metsző egyenes $35^\\circ$-os hegyesszöget zár be egymással. Mekkora szögű elforgatást kapunk az egymás utáni két tengelyes tükrözéssel?`,
        options: ['$35^\\circ$', '$70^\\circ$', '$145^\\circ$', '$17{,}5^\\circ$'],
        correct: 1,
        feedback: `Metsző tengelyek esetén a két tükrözés a metszéspont körüli $2\\varphi = 2 \\cdot 35^\\circ = 70^\\circ$-os elforgatás.`,
      },
      {
        question: `Egy pontot előbb az $O_1(1; 2)$, majd az $O_2(4; 0)$ pontra tükrözünk középpontosan. Melyik eltolásvektorral egyezik meg ez a kompozíció?`,
        options: ['$\\vec{v}(3; -2)$', '$\\vec{v}(6; -4)$', '$\\vec{v}(-6; 4)$', '$\\vec{v}(5; 2)$'],
        correct: 1,
        feedback: `Két középpontos tükrözés ($O_1$, majd $O_2$) eltolás a $2\\overrightarrow{O_1O_2} = 2(4 - 1;\\; 0 - 2) = (6; -4)$ vektorral.`,
      },
      {
        question: `Melyik állítás **igaz** két irányításváltó egybevágósági transzformáció egymás utáni alkalmazásáról?`,
        options: [
          'Mindig irányításváltó lesz',
          'Mindig irányítástartó lesz',
          'Mindig tengelyes tükrözés lesz',
          'Mindig van legalább egy fixpontja',
        ],
        correct: 1,
        feedback: `Két irányításváltás kioltja egymást, így az eredmény mindig **irányítástartó** (eltolás, elforgatás vagy identitás). Fixpontja nem feltétlenül van (pl. eltolásnál).`,
      },
    ],
  },

  // ── Összefoglalás ────────────────────────────────────────────
  {
    type: 'summary',
    levels: KOZEP,
    items: [
      `**Négy alaptranszformáció:** tengelyes tükrözés ($t \\perp PP'$, irányításváltó), középpontos tükrözés ($O$ felezi $PP'$-t, $= 180^\\circ$-os forgatás), eltolás ($\\overrightarrow{PP'} = \\vec{v}$, nincs fixpontja), elforgatás ($OP = OP'$, $+90^\\circ$ óramutatóval ellentétes).`,
      '**Koordinátaképletek:** $x$-tengely: $(x; -y)$; $y$-tengely: $(-x; y)$; origó / $180^\\circ$: $(-x; -y)$; $+90^\\circ$: $(-y; x)$; $-90^\\circ$: $(y; -x)$; eltolás: $(x + v_1; y + v_2)$.',
      '**Szimmetriák:** paralelogramma = 0 tengely + középpont; téglalap/rombusz = 2 tengely + középpont; négyzet = 4 tengely + középpont; húrtrapéz/deltoid = 1 tengely, nincs középpont; szabályos $n$-szög = $n$ tengely, középpont csak páros $n$-nél.',
      '**Háromszögek egybevágóságának 4 alapesete:** o–o–o, o–sz–o, sz–o–sz, valamint két oldal és a **nagyobbikkal** szemközti szög. (A 3 szög csak hasonlóság!)',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Irányítástartás:** eltolás, elforgatás, középpontos tükrözés irányítástartó (páros sok tengelyes tükrözés); tengelyes és csúszva tükrözés irányításváltó (páratlan sok).',
      '**Két tengelyes tükrözés:** párhuzamos tengelyek ($d$ távolság) $\\Rightarrow$ $2d$-vel eltolás merőlegesen; metsző tengelyek ($\\varphi$ szög) $\\Rightarrow$ $2\\varphi$-vel elforgatás a metszéspont körül ($90^\\circ$ esetén középpontos tükrözés).',
      '**Két középpontos tükrözés:** $O_1$ majd $O_2$ $\\Rightarrow$ eltolás $2\\overrightarrow{O_1O_2}$ vektorral.',
      '**Bizonyítások:** keresd meg a megfelelő háromszögpárt (o–o–o, o–sz–o, sz–o–sz, o–o–sz), vagy használj $90^\\circ$-os / $60^\\circ$-os elforgatást, amely egy lépésben ad szakaszegyenlőséget és szöget is!',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: 'Jöjjenek a **Kidolgozott feladatok**: 11 lépésenként megoldott példa, 5 tipikus érettségi hiba és 4 pontozott vizsgafeladat (2 közép + 2 emelt)!',
  },
];
