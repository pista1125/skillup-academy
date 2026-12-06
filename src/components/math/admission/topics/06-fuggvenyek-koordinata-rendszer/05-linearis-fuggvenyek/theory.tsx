import type { LessonBlock } from '../../../types';
import {
  InterceptTriangleFigure,
  LinearGraphFigure,
  ParallelAndPencilFigure,
  PointOnLineFigure,
  SlopeComparisonFigure,
  SlopeStepsGalleryFigure,
  TariffComparisonFigure,
  TwoPointFormulaFigure,
} from './figures';

/**
 * 6.5 Lineáris függvények – ELMÉLET (Tananyag fül, csak 8. osztályosoknak: '9-osztaly').
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const linearisTheory: LessonBlock[] = [
  {
    type: 'text',
    body: `A 8. osztályos központi felvételin az **5. feladat** rendszeresen a koordináta-rendszert és a **lineáris függvényeket** kéri számon: egy megadott $f(x) = ax + b$ szabály alapján kell függvényértéket számolni, tengelymetszeteket és zérushelyet meghatározni, eldönteni, hogy egy pont rajta van-e az egyenesen, kiszámítani a tengelyekkel bezárt háromszög területét, vagy két egyenes metszéspontját megkeresni. Emellett szöveges feladatokban (díjcsomagok, alapdíj + egységár, egyenletesen ürülő tartály) is lineáris kapcsolatokkal találkozol. Ebben a leckében a **6.2-es** és **6.4-es** leckében tanult koordinátás és grafikonos alapokra építve mindent megtanulsz az egyenesek világáról.`,
  },

  // ── 1. A lineáris függvény képlete: f(x) = ax + b és speciális esetei ──
  { type: 'section', title: 'A lineáris függvény képlete: f(x) = ax + b és speciális esetei' },
  {
    type: 'definition',
    term: 'Lineáris függvény',
    body: `Minden olyan függvényt, amelynek hozzárendelési szabálya felírható
$$f(x) = a \\cdot x + b \\quad (\\text{vagy röviden } y = ax + b)$$
alakban (ahol $a$ és $b$ adott valós számok), **lineáris függvénynek** nevezünk.
- A grafikonja a derékszögű koordináta-rendszerben mindig egy **egyenes** (innen a *lineáris* név).
- Különleges esetei:
  - Ha **$b = 0$**, akkor $f(x) = ax$: az egyenes átmegy az **origón**, vagyis a $(0; 0)$ ponton — ez a **6. osztályban és az 5.1-es leckében** tanult **egyenes arányosság**!
  - Ha **$a = 0$**, akkor $f(x) = b$: minden $x$-hez ugyanazt a $b$ értéket rendeli, grafikonja az **$x$-tengellyel párhuzamos (vízszintes) egyenes** (állandó, más néven **konstans függvény**).`,
  },
  {
    type: 'text',
    body: `Az alábbi táblázat összefoglalja a legfontosabb lineáris függvénytípusokat és jellemzőiket:

| Szabály | $a$ és $b$ értéke | A grafikon iránya és helyzete | Példa |
|---|---|---|---|
| $f(x) = ax + b$ | $a > 0$, $b \\neq 0$ | Balról jobbra **emelkedő** egyenes, $(0; b)$-ben metszi az $y$-tengelyt | $f(x) = 2x - 1$ |
| $f(x) = ax + b$ | $a < 0$, $b \\neq 0$ | Balról jobbra **süllyedő** egyenes, $(0; b)$-ben metszi az $y$-tengelyt | $f(x) = -\\frac{1}{2}x + 3$ |
| $f(x) = ax$ | $a \\neq 0$, $b = 0$ | **Origón átmenő** egyenes (egyenes arányosság) | $f(x) = 3x$ |
| $f(x) = b$ | $a = 0$ | **Vízszintes** egyenes az $y = b$ magasságban (konstans függvény) | $f(x) = 4$ |`,
  },
  {
    type: 'figure',
    figure: (
      <LinearGraphFigure
        title="Általános lineáris, egyenes arányosság (b = 0) és konstans (a = 0)"
        lines={[
          { a: 2, b: -1, label: 'f(x) = 2x − 1', color: '#4f46e5', labelX: 2.3, labelDy: -14 },
          { a: 1, b: 0, label: 'g(x) = x', color: '#059669', labelX: -2.2, labelDy: -12 },
          { a: 0, b: 3, label: 'h(x) = 3', color: '#d97706', labelX: -2.3, labelDy: -12 },
        ]}
        points={[
          { x: 0, y: 0, label: '(0; 0)', color: '#059669', dx: 7, dy: 13 },
          { x: 0, y: -1, label: '(0; −1)', color: '#4f46e5', dx: 7, dy: 12 },
          { x: 0, y: 3, label: '(0; 3)', color: '#d97706', dx: 7, dy: -8 },
        ]}
        bounds={{ xMin: -3, xMax: 4, yMin: -3, yMax: 5 }}
        footer="b = 0 esetén átmegy az origón; a = 0 esetén vízszintes egyenes!"
      />
    ),
    caption: 'A három alaptípus egy koordináta-rendszerben: f(x) = 2x − 1 általános lineáris függvény, g(x) = x egyenes arányosság (b = 0), h(x) = 3 pedig állandó függvény (a = 0).',
  },
  {
    type: 'tip',
    title: 'Mit jelent az f(x) jelölés?',
    body: `Az $f(x)$ nem szorzást jelent ($f \\cdot x$), hanem **a függvény $x$ helyen felvett értékét**!
- Ha $f(x) = 3x - 4$, akkor $f(2)$ azt jelenti: *„írd be $x$ helyére a $2$-t”* $\\implies f(2) = 3 \\cdot 2 - 4 = 2$.
- Ha fordítva kérdezik: *„melyik $x$-re igaz, hogy $f(x) = 11$?”*, akkor **egyenletet** kell megoldanod: $3x - 4 = 11 \\implies 3x = 15 \\implies x = 5$.`,
  },

  // ── 2. A meredekség (a) jelentése és a lépcső-módszer (Δy / Δx) ──
  { type: 'section', title: 'A meredekség (a) jelentése és a lépcső-módszer (Δy / Δx)' },
  {
    type: 'definition',
    term: 'Meredekség (iránytényező)',
    body: `Az $f(x) = ax + b$ egyenes **$a$** számát (gyakran $m$-mel is jelölik) az egyenes **meredekségének** nevezzük. Megmutatja, hogy ha az $x$ értéke **$1$ egységgel nő**, akkor az $y$ értéke **mennyivel változik**:
- ha **$a > 0$**, az egyenes **szigorúan növekvő** ($1$-et jobbra, $a$-t **fel**);
- ha **$a < 0$**, az egyenes **szigorúan csökkenő** ($1$-et jobbra, $\\lvert a \\rvert$-t **le**);
- ha **$a = 0$**, az egyenes **vízszintes** (nem emelkedik és nem süllyed);
- minél nagyobb $\\lvert a \\rvert$, annál **meredekebb** az egyenes (pl. $y = 3x$ meredekebb, mint $y = \\frac{1}{2}x$, és $y = -4x$ meredekebben esik, mint $y = -x$).`,
  },
  {
    type: 'figure',
    figure: <SlopeComparisonFigure />,
    caption: 'Balra: pozitív (a > 0), negatív (a < 0) és nulla (a = 0) meredekségű egyenesek. Jobbra: két párhuzamos egyenes meredeksége azonos (a₁ = a₂ = 1), csak a tengelymetszetük (b) különbözik.',
  },
  {
    type: 'rule',
    title: 'A lépcső-módszer (Δy / Δx)',
    body: `Ha a grafikonon két biztos rácspontot választasz — legyen $P_1(x_1; y_1)$ és $P_2(x_2; y_2)$ —, akkor a meredekség a függőleges és a vízszintes elmozdulás hányadosa:
$$a = \\frac{\\Delta y}{\\Delta x} = \\frac{y_2 - y_1}{x_2 - x_1} = \\frac{\\text{függőleges elmozdulás}}{\\text{vízszintes elmozdulás}}$$
- **Tört meredekségnél** (pl. $a = \\frac{p}{q}$) nem érdemes $1$-et lépni jobbra, mert törtrészhez jutnál. Inkább lépj a **nevezőnyit ($q$) jobbra** és a **számlálónyit ($p$) fel vagy le**!
- Például $a = -\\frac{2}{3}$ esetén: **$3$-at jobbra, $2$-t le** — így pontosan újabb rácspontba érkezel.`,
  },
  {
    type: 'figure',
    figure: <SlopeStepsGalleryFigure />,
    caption: 'Négy tipikus meredekség a lépcső-módszerrel: egész pozitív (a = 2), tört pozitív (a = 1/2: +2 jobbra, +1 fel), negatív (a = −1: +1 jobbra, −1 le) és nulla (a = 0).',
  },
  {
    type: 'mistake',
    title: 'Az a és a b felcserélése a képletben',
    wrong: `„Az $f(x) = 5 - 2x$ egyenes meredeksége $5$, és az $y$-tengelyt a $(0; -2)$ pontban metszi.”`,
    why: `A meredekség **mindig az $x$ szorzószáma (együtthatója)** az előjelével együtt, a tengelymetszet pedig a **szabadon álló konstans tag** — akkor is, ha a képletben fordított sorrendben írták fel őket!`,
    right: `Rendezd gondolatban $ax + b$ sorrendbe: $f(x) = -2x + 5$, így a meredekség $a = -2$, az $y$-tengelymetszet pedig $b = 5$, vagyis a $(0; 5)$ pont.`,
  },

  // ── 3. Az y-tengelymetszet (b) és a függőleges eltolás ──
  { type: 'section', title: 'Az y-tengelymetszet (b) és a függőleges eltolás' },
  {
    type: 'definition',
    term: 'y-tengelymetszet és függőleges eltolás',
    body: `Az $f(x) = ax + b$ szabályban a **$b$** konstans tag az **$y$-tengelymetszet**:
- Az $y$-tengelyen minden pont első koordinátája $x = 0$, és $f(0) = a \\cdot 0 + b = b$.
- Tehát az egyenes az $y$-tengelyt mindig a **$(0; b)$** pontban metszi!
- Ha az $y = ax$ (origón átmenő) egyeneshez hozzáadunk $b$-t, akkor az egész egyenes **függőlegesen eltolódik**:
  - ha **$b > 0$**, akkor **$b$ egységgel felfelé**;
  - ha **$b < 0$**, akkor **$\\lvert b \\rvert$ egységgel lefelé**.`,
  },
  {
    type: 'figure',
    figure: (
      <LinearGraphFigure
        title="Az y = x egyenes függőleges eltolása b segítségével"
        lines={[
          { a: 1, b: 2, label: 'y = x + 2', color: '#059669', labelX: -2.2, labelDy: -12 },
          { a: 1, b: 0, label: 'y = x', color: '#4f46e5', labelX: 2.3, labelDy: -14 },
          { a: 1, b: -3, label: 'y = x − 3', color: '#e11d48', labelX: 2.2, labelDy: 14 },
        ]}
        points={[
          { x: 0, y: 2, label: '(0; 2)', color: '#059669', dx: -44, dy: -4 },
          { x: 0, y: 0, label: '(0; 0)', color: '#4f46e5', dx: 8, dy: 12 },
          { x: 0, y: -3, label: '(0; −3)', color: '#e11d48', dx: -48, dy: 4 },
        ]}
        bounds={{ xMin: -3, xMax: 4, yMin: -4, yMax: 4 }}
        footer="b > 0: eltolás felfelé  |  b < 0: eltolás lefelé  |  a meredekség nem változik!"
      />
    ),
    caption: 'Az y = x egyenes 2 egységgel felfelé tolva y = x + 2, 3 egységgel lefelé tolva y = x − 3 lesz. Minden pont y-koordinátája pontosan b-vel változik.',
  },
  {
    type: 'rule',
    title: 'Mit jelent egy egyenes eltolása az y-tengely mentén?',
    body: `Ha az $f(x) = ax + b$ függvény grafikonját:
- **$c$ egységgel felfelé** tolod, az új szabály: $g(x) = ax + (b + c)$;
- **$c$ egységgel lefelé** tolod, az új szabály: $g(x) = ax + (b - c)$.
Például ha az $f(x) = -2x + 3$ egyenest $5$ egységgel lefelé toljuk, akkor $g(x) = -2x + 3 - 5 = -2x - 2$. A meredekség ($-2$) változatlan marad!`,
  },
  {
    type: 'text',
    body: `A $b$ előjeléből ránézésre megmondhatod, hol keresztezi az egyenes az $y$-tengelyt:

| $b$ előjele | Az $y$-tengelymetszet helye | Eltolás az $y = ax$ egyeneshez képest |
|---|---|---|
| $b > 0$ | Az origó **felett**, a pozitív $y$-féltengelyen | $b$ egységgel **felfelé** tolva |
| $b = 0$ | Pontosan az **origóban** $(0; 0)$ | Nincs eltolás (egyenes arányosság) |
| $b < 0$ | Az origó **alatt**, a negatív $y$-féltengelyen | $\\lvert b \\rvert$ egységgel **lefelé** tolva |`,
  },
  {
    type: 'mistake',
    title: 'Eltoláskor a meredekséghez adják hozzá az eltolást',
    wrong: `„Ha az $f(x) = 2x + 1$ egyenest $3$ egységgel felfelé toljuk, akkor $g(x) = 5x + 1$ lesz.”`,
    why: `A függőleges eltolás az egyenes dőlésszögét (meredekségét) **nem változtatja meg** — csak az egész egyenes kerül magasabbra vagy alacsonyabbra, vagyis kizárólag a $b$ konstans tag módosul!`,
    right: `A meredekség marad $a = 2$, és $b = 1 + 3 = 4$, tehát a helyes szabály: **$g(x) = 2x + 4$**.`,
  },

  // ── 4. Zérushely (f(x) = 0) és a grafikon gyors ábrázolása két ponttal ──
  { type: 'section', title: 'Zérushely (f(x) = 0) és a grafikon gyors ábrázolása két ponttal' },
  {
    type: 'definition',
    term: 'Zérushely (x-tengelymetszet)',
    body: `Egy függvény **zérushelye** az a bemeneti $x$ érték, amelyre a függvény értéke **nulla**, azaz **$f(x) = 0$**.
- Számítása $a \\neq 0$ esetén:
  $$ax + b = 0 \\implies ax = -b \\implies x = -\\frac{b}{a}$$
- Grafikusan a zérushely megmutatja, hogy az egyenes **hol metszi az $x$-tengelyt**: a metszéspont koordinátája **$(x_0; 0)$**!
- *(Figyelj a különbségre: a **zérushely** egyetlen szám, pl. $x = 3$; az **$x$-tengelymetszet pontja** pedig koordinátapár: $(3; 0)$!)*
- Speciális eset: ha $a = 0$ és $b \\neq 0$ (vízszintes egyenes az $x$-tengely felett vagy alatt), akkor **nincs zérushelye**!`,
  },
  {
    type: 'rule',
    title: 'A grafikon megrajzolásának két leggyorsabb módja',
    body: `Mivel két különböző pont egyértelműen meghatároz egy egyenest, a lineáris függvény grafikonjához **elég 2 biztos pont** (plusz egy 3. pont ellenőrzésnek):
1. **Lépcsőzés az $y$-tengelymetszetből (leggyorsabb egész vagy tört meredekségnél):**
   - Jelöld be a $(0; b)$ pontot az $y$-tengelyen!
   - Ha a meredekség $a = \\frac{p}{q}$, akkor a $(0; b)$ pontból lépj **$q$ egységet jobbra** és **$p$ egységet fel** (ha $p < 0$, akkor $\\lvert p \\rvert$ egységet **le**).
   - Kösd össze a kapott pontokat vonalzóval, és húzd túl rajtuk az egyenest!
2. **Két tengelymetszet / értéktáblázat módszere:**
   - Számold ki a két tengelymetszetet: $(0; b)$ és $(x_0; 0)$! Ha mindkettő szép rácspont (pl. $(0; 2)$ és $(3; 0)$), azonnal behúzhatod rajtuk az egyenest.
   - Ha a zérushely tört, válassz még egy olyan $x$-et, amely a nevező többszöröse, hogy egész $y$-t kapj!`,
  },
  {
    type: 'figure',
    figure: (
      <LinearGraphFigure
        title="Az f(x) = 2x − 2 egyenes ábrázolása lépcsővel és zérushellyel"
        lines={[{ a: 2, b: -2, label: 'f(x) = 2x − 2', color: '#4f46e5', labelX: 2.3, labelDy: -14 }]}
        slopeStep={{ fromX: 0, dx: 1, a: 2, b: -2, dxLabel: '+1', dyLabel: '+2', color: '#059669' }}
        points={[
          { x: 0, y: -2, label: '(0; −2)', color: '#059669', dx: -48, dy: 4 },
          { x: 1, y: 0, label: 'zérushely: (1; 0)', color: '#d97706', dx: 10, dy: 14 },
          { x: 2, y: 2, label: '(2; 2)', color: '#7c3aed', dx: 8, dy: -6 },
        ]}
        bounds={{ xMin: -2, xMax: 4, yMin: -4, yMax: 5 }}
        footer="Indulás: (0; −2)  →  +1 jobbra, +2 fel  →  (1; 0) zérushely!"
      />
    ),
    caption: 'Az f(x) = 2x − 2 függvény y-tengelymetszete (0; −2), meredeksége a = 2 (+1 jobbra, +2 fel), zérushelye pedig x = 1, vagyis az x-tengelyt az (1; 0) pontban metszi.',
  },
  {
    type: 'figure',
    figure: (
      <LinearGraphFigure
        title="Gyors ábrázolás a két tengelymetszettel: g(x) = −(2/3)x + 2"
        lines={[{ a: -2 / 3, b: 2, label: 'g(x) = −⅔x + 2', color: '#e11d48', labelX: -1.4, labelDy: -14 }]}
        slopeStep={{ fromX: 0, dx: 3, a: -2 / 3, b: 2, dxLabel: '+3', dyLabel: '−2', color: '#059669' }}
        points={[
          { x: 0, y: 2, label: '(0; 2)', color: '#059669', dx: -42, dy: -6 },
          { x: 3, y: 0, label: '(3; 0)', color: '#d97706', dx: 8, dy: -8 },
        ]}
        bounds={{ xMin: -2, xMax: 5, yMin: -2, yMax: 4 }}
        footer="Tengelymetszetek: (0; 2) és (3; 0) — vagy (0; 2)-ből +3 jobbra, −2 le!"
      />
    ),
    caption: 'Tört meredekségnél (a = −2/3) a két tengelymetszet — (0; 2) és (3; 0) — vagy a nevezőnyi (+3) lépés azonnal pontos rácspontot ad.',
  },
  {
    type: 'mistake',
    title: 'Az x- és az y-tengelymetszet összekeverése',
    wrong: `„Az $f(x) = 2x - 6$ egyenes $y$-tengelymetszete $(3; 0)$, az $x$-tengelymetszete pedig $(0; -6)$.”`,
    why: `Az $y$-tengely minden pontjának **$x$-koordinátája $0$** (tehát $(0; y)$ alakú), az $x$-tengely minden pontjának pedig **$y$-koordinátája $0$** (tehát $(x; 0)$ alakú)!`,
    right: `$x = 0$ helyettesítéssel az $y$-tengelymetszet $(0; -6)$; az $f(x) = 0$ egyenletből pedig $2x - 6 = 0 \\implies x = 3$, tehát az $x$-tengelymetszet $(3; 0)$.`,
  },

  // ── 5. A képlet leolvasása grafikonról és két megadott pontból ──
  { type: 'section', title: 'A képlet leolvasása grafikonról és két megadott pontból' },
  {
    type: 'rule',
    title: '1. eset: Képlet leolvasása grafikonról',
    body: `Ha egy berajzolt egyenes szabályát ($f(x) = ax + b$) kell megadnod, haladj ebben a sorrendben:
1. **Olvasd le a $b$-t:** nézd meg, hol metszi az egyenes az **$y$-tengelyt** — a $(0; b)$ pont második koordinátája maga a $b$!
2. **Olvasd le az $a$-t lépcsővel:** válassz két pontos **rácspontot** az egyenesen (az egyik lehet maga a $(0; b)$), és számold meg, mennyit lépsz jobbra ($\\Delta x$) és mennyit fel vagy le ($\\Delta y$). Ebből $a = \\frac{\\Delta y}{\\Delta x}$.
3. **Ellenőrizz egy 3. ponttal:** helyettesítsd be a grafikon egy másik rácspontjának $x$-ét a felírt képletbe — ha megkapod az $y$-ját, biztosan jó a szabály!`,
  },
  {
    type: 'rule',
    title: '2. eset: Képlet felírása két általános pontból (amikor egyik sem az y-tengelyen van)',
    body: `Ha a feladat csak két pontot ad meg, pl. $P_1(x_1; y_1)$ és $P_2(x_2; y_2)$, és egyiknél sem $x = 0$:
1. **Számold ki a meredekséget:**
   $$a = \\frac{y_2 - y_1}{x_2 - x_1}$$
2. **Helyettesítsd be az egyik pontot** az $y = ax + b$ egyenletbe, és számold ki belőle $b$-t!
3. **Ellenőrizz a másik ponttal!**`,
  },
  {
    type: 'figure',
    figure: <TwoPointFormulaFigure />,
    caption: 'Két általános pontból — P₁(−2; −1) és P₂(2; 5) — először a lépcsőháromszögből megkapjuk a meredekséget (a = 6/4 = 1,5), majd visszahelyettesítéssel az y-tengelymetszetet (b = 2).',
  },
  {
    type: 'tip',
    title: 'Mindegy, melyik pont az első és melyik a második!',
    body: `A meredekség képletében ($a = \\frac{y_2 - y_1}{x_2 - x_1}$) felcserélheted $P_1$-et és $P_2$-t, **csak a számlálóban és a nevezőben azonos sorrendben vonj ki**!
- Például $P_1(-2; -1)$ és $P_2(2; 5)$ esetén: $\\frac{5 - (-1)}{2 - (-2)} = \\frac{6}{4} = 1{,}5$, és fordítva is: $\\frac{-1 - 5}{-2 - 2} = \\frac{-6}{-4} = 1{,}5$.
- **Tilos** azonban a számlálóban $P_2 - P_1$-et, a nevezőben pedig $P_1 - P_2$-t írni, mert akkor rossz előjelet kapsz!`,
  },
  {
    type: 'mistake',
    title: 'Fordított hányados (Δx / Δy) a meredekség számításakor',
    wrong: `„Ha a grafikonon $3$-at lépünk jobbra és $1$-et felfelé, akkor a meredekség $a = \\frac{3}{1} = 3$.”`,
    why: `A meredekség **mindig a függőleges elmozdulás ($\\Delta y$) osztva a vízszintes elmozdulással ($\\Delta x$)** — „először az emelkedés, alul a megtett út”!`,
    right: `Ha $\\Delta x = 3$ és $\\Delta y = 1$, akkor $a = \\frac{\\Delta y}{\\Delta x} = \\mathbf{\\frac{1}{3}}$ (laposan emelkedő egyenes).`,
  },

  // ── 6. Pont illeszkedése az egyenesre és hiányzó koordináta keresése ──
  { type: 'section', title: 'Pont illeszkedése az egyenesre és hiányzó koordináta keresése' },
  {
    type: 'rule',
    title: 'Rajta van-e egy pont az egyenesen?',
    body: `Annak eldöntéséhez, hogy a $P(x_0; y_0)$ pont rajta van-e az $f(x) = ax + b$ egyenesen, **nincs szükséged ábrázolásra** (főleg nagy vagy tört koordinátáknál!):
1. Helyettesítsd be a pont első koordinátáját ($x_0$) az $f(x)$ szabályba: számold ki $f(x_0) = a \\cdot x_0 + b$ értékét!
2. Hasonlítsd össze a kapott számot a pont második koordinátájával ($y_0$):
   - ha **$f(x_0) = y_0$**, akkor a pont **rajta van** (illeszkedik) az egyenesen;
   - ha **$f(x_0) \\neq y_0$**, akkor a pont **nincs rajta** az egyenesen.`,
  },
  {
    type: 'figure',
    figure: <PointOnLineFigure />,
    caption: 'Az f(x) = 2x − 1 egyenesnél f(2) = 3 (A rajta van), f(−1) = −3 (C rajta van), viszont f(1) = 1 ≠ 4, így B(1; 4) kívül esik az egyenesen.',
  },
  {
    type: 'rule',
    title: 'Hiányzó koordináta vagy paraméter meghatározása',
    body: `A felvételin gyakran azt kérik, hogy egy pont **illeszkedjen** az egyenesre, és ehhez egy ismeretlen betűt kell kiszámolnod:
- **Hiányzó $y$ koordináta** — pl. $Q(5; m)$ rajta van $f(x) = 2x - 3$-on: egyszerűen helyettesíts be: $m = f(5) = 2 \\cdot 5 - 3 = 7$.
- **Hiányzó $x$ koordináta** — pl. $R(k; 11)$ rajta van $f(x) = 2x - 3$-on: oldd meg az egyenletet: $2k - 3 = 11 \\implies 2k = 14 \\implies k = 7$.
- **Hiányzó paraméter a képletben** — pl. $f(x) = ax + 4$ átmegy $(2; 10)$-en: helyettesítsd be a pontot: $a \\cdot 2 + 4 = 10 \\implies a = 3$.`,
  },
  {
    type: 'mistake',
    title: 'Az x és az y koordináta felcserélése behelyettesítéskor',
    wrong: `„A $P(4; 1)$ pont rajta van $f(x) = 3x + 1$-en, mert $3 \\cdot 1 + 1 = 4$.”`,
    why: `A rendezett párban az **első szám mindig $x$**, a **második szám mindig $y = f(x)$**! Ha az $1$-et írod $x$ helyére, akkor valójában az $(1; 4)$ pontot vizsgáltad, nem a $(4; 1)$-et.`,
    right: `A $P(4; 1)$ pontnál $x = 4$-et kell behelyettesíteni: $f(4) = 3 \\cdot 4 + 1 = 13 \\neq 1$, tehát $P(4; 1)$ **nincs rajta** az egyenesen.`,
  },

  // ── 7. Párhuzamos egyenesek és azonos tengelymetszetű egyenesek ──
  { type: 'section', title: 'Párhuzamos egyenesek és azonos tengelymetszetű egyenesek' },
  {
    type: 'rule',
    title: 'Párhuzamos egyenesek (azonos meredekség)',
    body: `Két lineáris függvény ($f(x) = a_1 x + b_1$ és $g(x) = a_2 x + b_2$) grafikonja pontosan akkor **párhuzamos** (és nem esik egybe), ha:
$$a_1 = a_2 \\quad \\text{és} \\quad b_1 \\neq b_2$$
Vagyis **ugyanaz a meredekségük**, de más magasságban metszik az $y$-tengelyt! (Ha $a_1 = a_2$ és $b_1 = b_2$ is teljesül, akkor a két egyenes **egybeesik**.)
- *Tipikus felvételi feladat:* „Adj meg olyan egyenest, amely párhuzamos $y = 3x - 2$-vel, és átmegy a $P(2; 11)$ ponton!”
  - Mivel párhuzamosak, az új meredekség is $a = 3$, tehát $g(x) = 3x + b$.
  - Helyettesítsük be $P(2; 11)$-et: $3 \\cdot 2 + b = 11 \\implies b = 5$, így **$g(x) = 3x + 5$**.`,
  },
  {
    type: 'rule',
    title: 'Azonos y-tengelymetszetű egyenesek (közös b)',
    body: `Ha két egyenes képletében **$b_1 = b_2$**, de **$a_1 \\neq a_2$**, akkor a két egyenes **pontosan az $y$-tengelyen, a $(0; b)$ pontban metszi egymást**!
- Például az $f(x) = 2x + 1$ és a $g(x) = -x + 1$ egyenesek metszéspontja azonnal, számolás nélkül leolvasható: **$(0; 1)$**.`,
  },
  {
    type: 'figure',
    figure: <ParallelAndPencilFigure />,
    caption: 'Balra: párhuzamos egyenesek családja (azonos meredekség, a = 1, eltérő b). Jobbra: azonos y-tengelymetszetű egyenesek (mindegyik átmegy a (0; 1) ponton, csak a meredekségük más).',
  },
  {
    type: 'text',
    body: `Két egyenes ($f(x) = a_1 x + b_1$ és $g(x) = a_2 x + b_2$) kölcsönös helyzete a két paraméter alapján azonnal eldönthető:

| Feltétel | Kölcsönös helyzet | Közös pontok száma |
|---|---|---|
| $a_1 \\neq a_2$ | **Metsző egyenesek** | $1$ db metszéspont |
| $a_1 \\neq a_2$ és $b_1 = b_2$ | **Az $y$-tengelyen metsző egyenesek** | $1$ db: pontosan a $(0; b_1)$ pont |
| $a_1 = a_2$ és $b_1 \\neq b_2$ | **Párhuzamos egyenesek** | $0$ db (nincs metszéspont) |
| $a_1 = a_2$ és $b_1 = b_2$ | **Egybeeső egyenesek** | Végtelen sok (ugyanaz az egyenes) |`,
  },

  // ── 8. Két egyenes metszéspontja és a tengelyekkel bezárt háromszög ──
  { type: 'section', title: 'Két egyenes metszéspontja és a tengelyekkel bezárt háromszög' },
  {
    type: 'rule',
    title: 'Két egyenes metszéspontjának meghatározása',
    body: `Ha $a_1 \\neq a_2$, akkor az $f(x) = a_1 x + b_1$ és $g(x) = a_2 x + b_2$ egyenesek **egyetlen közös pontban metszik egymást**. A metszéspontban mindkét függvény értéke azonos:
1. **Tedd egyenlővé** a két szabályt: $a_1 x + b_1 = a_2 x + b_2$, és oldd meg az egyenletet $x$-re!
2. **Helyettesítsd vissza** a kapott $x$ értéket az egyik (majd ellenőrzésképpen a másik) szabályba, hogy megkapd az $y$ koordinátát!
3. A metszéspontot rendezett párként add meg: **$M(x; y)$**.
*(Ha grafikusan keresed, az ábrázolt két egyenes kereszteződési pontjának koordinátáit olvasod le — de tört eredménynél csak az egyenlet ad pontos választ!)*`,
  },
  {
    type: 'figure',
    figure: (
      <LinearGraphFigure
        title="Két egyenes metszéspontja: f(x) = 2x − 3 és g(x) = −x + 6"
        lines={[
          { a: 2, b: -3, label: 'f(x) = 2x − 3', color: '#4f46e5', labelX: 3.6, labelDy: -14 },
          { a: -1, b: 6, label: 'g(x) = −x + 6', color: '#e11d48', labelX: 1.2, labelDy: -14 },
        ]}
        points={[
          { x: 3, y: 3, label: 'M(3; 3)', color: '#059669', dx: 8, dy: -6 },
        ]}
        bounds={{ xMin: -1, xMax: 6, yMin: -4, yMax: 7 }}
        footer="Egyenlet: 2x − 3 = −x + 6  →  3x = 9  →  x = 3, y = 3  →  M(3; 3)"
      />
    ),
    caption: 'A metszéspont az egyetlen olyan (x; y) pont, amely mindkét egyenesen rajta van: f(3) = 3 és g(3) = 3.',
  },
  {
    type: 'rule',
    title: 'A tengelyekkel bezárt háromszög területe (OH 5. feladat klasszikus)',
    body: `Ha egy egyenes mindkét koordinátatengelyt metszi ($a \\neq 0$ és $b \\neq 0$), akkor az egyenes és a két tengely egy **derékszögű háromszöget** zár közre, amelynek a derékszögű csúcsa az origó $O(0; 0)$!
- Az egyik befogó az $y$-tengelyen van: hossza **$\\lvert b \\rvert$**.
- A másik befogó az $x$-tengelyen van: hossza **$\\lvert x_0 \\rvert$** (a zérushely abszolút értéke!).
- A háromszög területe ezért mindig:
$$T = \\frac{\\lvert x_0 \\rvert \\cdot \\lvert b \\rvert}{2}$$`,
  },
  {
    type: 'figure',
    figure: <InterceptTriangleFigure />,
    caption: 'Az f(x) = −0,5x + 3 egyenes az y-tengelyt a (0; 3), az x-tengelyt a (6; 0) pontban metszi. A két befogó hossza 3 és 6 egység, így a háromszög területe (6 · 3) / 2 = 9 területegység.',
  },
  {
    type: 'tip',
    title: 'Vigyázz a negatív metszéspontokkal a területszámításnál!',
    body: `Ha például az $y$-tengelymetszet $(0; -4)$ vagy a zérushely $(-6; 0)$, a **háromszög oldalhosszai akkor is pozitívak** ($4$ és $6$ egység)! Soha ne adj meg negatív területet: mindig vedd a két tengelymetszet **abszolút értékét**, mielőtt összeszorzod és elosztod $2$-vel.`,
  },
  {
    type: 'text',
    body: `**Mi történik az egyenlettel, ha párhuzamos egyenesek metszéspontját próbálod kiszámolni?**
Ha például $f(x) = 2x + 3$ és $g(x) = 2x - 1$, akkor a $2x + 3 = 2x - 1$ egyenletből $2x$ kivonása után $3 = -1$ **ellentmondást** kapsz — ez pontosan azt igazolja, hogy a két egyenes párhuzamos, tehát **nincs közös pontjuk**.`,
  },

  // ── 9. Hétköznapi lineáris modellek és ellenőrzés ──
  { type: 'section', title: 'Hétköznapi lineáris modellek és ellenőrzés' },
  {
    type: 'text',
    body: `A lineáris függvény ($f(x) = ax + b$) a hétköznapi élet egyik leggyakoribb matematikai modellje: minden olyan folyamatot leír, amely **egy adott kezdőértékről indul ($b$)**, és **egyenletes ütemben változik ($a$)**!

| Hétköznapi helyzet | Mit jelent $b$ (kezdőérték)? | Mit jelent $a$ (változás üteme)? | Példa szabály |
|---|---|---|---|
| Taxi / mobil díjcsomag | Alapdíj ($0$ egységnél fizetendő) | Egységár (Ft / km vagy Ft / perc) | $K(x) = 450x + 1100$ |
| Egyenletesen ürülő tartály | Kezdeti vízmennyiség (liter) | **Negatív** kiáramlás (liter / perc) | $V(t) = 120 - 8t$ |
| Megtakarítás perselyben | Kezdeti összeg (Ft) | Heti befizetés (Ft / hét) | $P(x) = 1500x + 4000$ |
| Egyenletes mozgás | Kiindulási távolság (km) | Sebesség (km / óra) | $s(t) = 60t + 20$ |`,
  },
  {
    type: 'figure',
    figure: <TariffComparisonFigure />,
    caption: 'Két díjcsomag összehasonlítása: az A csomag alapdíja 3 ezer Ft, de alacsonyabb a meredeksége (egységára); a B csomag alapdíj nélküli, de meredekebben drágul. A metszéspont (6; 6) mutatja, hol egyforma a két költség.',
  },
  {
    type: 'rule',
    title: 'Hogyan értelmezd a modellt és hogyan ellenőrizz?',
    body: `Szöveges lineáris feladatoknál mindig figyelj három dologra:
1. **Értelmezési tartomány a valóságban:** az idő, távolság vagy darabszám általában **nem lehet negatív** ($x \\ge 0$), és egy kiürülő tartálynál a folyamat a **zérushelynél ($V(t) = 0$) véget ér** (nem lehet negatív liter víz a tartályban!).
2. **Metszéspont jelentése:** két díjcsomag metszéspontja az a mennyiség, ahol a két csomag **pontosan ugyanannyiba kerül**. Ettől balra az alacsonyabb $b$-jű, ettől jobbra a kisebb $a$-jú (laposabb) csomag az olcsóbb!
3. **10 másodperces ellenőrzés:** helyettesítsd vissza a $0$-t (megkapod-e a kezdőértéket?) és a metszéspontot mindkét képletbe (egyenlő-e a két költség?)!`,
  },
  {
    type: 'tip',
    title: 'Kulcsszavak a szöveges feladatokban',
    body: `Ha szövegből kell felírnod az $f(x) = ax + b$ képletet, keresd ezt a két jellegzetes kifejezést:
- **„alapdíj”, „kezdőösszeg”, „induláskor”, „kezdetben”, „0 perckor”** $\\implies$ ez mindig a **$b$** konstans tag!
- **„kilométerenként”, „percenként”, „óránként”, „hetente”, „darabonként”** $\\implies$ ez mindig az **$a$** meredekség (ha fogy, ürül vagy csökken, akkor **negatív előjellel**)!`,
  },
  {
    type: 'figure',
    figure: (
      <LinearGraphFigure
        title="Kiürülő tartály modellje: V(t) = −1,5t + 6 (100 literes egységekben)"
        lines={[{ a: -1.5, b: 6, label: 'V(t) = 6 − 1,5t', color: '#e11d48', labelX: 2.2, labelDy: -14 }]}
        slopeStep={{ fromX: 0, dx: 2, a: -1.5, b: 6, dxLabel: '+2 óra', dyLabel: '−3', color: '#059669' }}
        points={[
          { x: 0, y: 6, label: 'indulás: (0; 6)', color: '#4f46e5', dx: 8, dy: 4 },
          { x: 4, y: 0, label: 'kiürül: (4; 0)', color: '#d97706', dx: 6, dy: -10 },
        ]}
        bounds={{ xMin: 0, xMax: 6, yMin: 0, yMax: 7 }}
        footer="Kezdőérték b = 6 (600 l), meredekség a = −1,5 (−150 l/óra), zérushely t = 4 óra!"
      />
    ),
    caption: 'Negatív meredekségű hétköznapi modell: az y-tengelymetszet a kezdeti vízmennyiséget, a zérushely pedig a teljes kiürülés időpontját adja meg.',
  },

  // ── Összefoglalás ──────────────────────────────────────────
  {
    type: 'summary',
    items: [
      `**Alapegyenlet ($f(x) = ax + b$):** $a$ a **meredekség** ($a = \\frac{\\Delta y}{\\Delta x}$), $b$ az **$y$-tengelymetszet** — a $(0; b)$ pont. Ha $b = 0$: egyenes arányosság; ha $a = 0$: vízszintes (konstans) egyenes.`,
      `**Eltolás és zérushely:** $b$ növelése felfelé, csökkentése lefelé tolja az egyenest. A **zérushely** az $ax + b = 0$ megoldása ($x_0 = -\\frac{b}{a}$), az $x$-tengelymetszet pontja **$(x_0; 0)$**.`,
      `**Képlet két pontból:** $P_1(x_1; y_1)$ és $P_2(x_2; y_2)$ esetén először $a = \\frac{y_2 - y_1}{x_2 - x_1}$, majd az egyik pont behelyettesítésével megkapod $b$-t.`,
      `**Pont illeszkedése:** a $P(x_0; y_0)$ pont pontosan akkor van az egyenesen, ha **$f(x_0) = y_0$**.`,
      `**Párhuzamosság és azonos tengelymetszet:** párhuzamosak, ha **$a_1 = a_2$** (és $b_1 \\neq b_2$); ha **$b_1 = b_2$**, akkor a $(0; b)$ pontban metszik egymást.`,
      `**Metszéspont és tengely-háromszög:** a metszéspont az $a_1 x + b_1 = a_2 x + b_2$ egyenletből adódik; a két tengellyel közrezárt derékszögű háromszög területe **$T = \\frac{\\lvert x_0 \\rvert \\cdot \\lvert b \\rvert}{2}$**.`,
      `**Hétköznapi modellek:** $b$ a kezdőérték (alapdíj, induló mennyiség), $a$ az egységnyi változás (egységár, ürülési ütem); a zérushely gyakran a kifogyás idejét jelenti.`,
    ],
  },

  // ── Villámellenőrzés ───────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Mi a meredeksége és az $y$-tengelymetszete az $f(x) = 7 - 3x$ lineáris függvénynek?`,
        options: [
          'Meredeksége $7$, $y$-tengelymetszete $(0; -3)$',
          'Meredeksége $-3$, $y$-tengelymetszete $(0; 7)$',
          'Meredeksége $3$, $y$-tengelymetszete $(7; 0)$',
        ],
        correct: 1,
        feedback: `Rendezve $f(x) = -3x + 7$, tehát $a = -3$ a meredekség és $b = 7$, így az $y$-tengelymetszet $(0; 7)$.`,
      },
      {
        question: `Hol van az $f(x) = 4x - 12$ függvény zérushelye?`,
        options: ['$x = 3$', '$x = -3$', '$x = -12$'],
        correct: 0,
        feedback: `Zérushelyen $f(x) = 0 \\implies 4x - 12 = 0 \\implies 4x = 12 \\implies x = \\mathbf{3}$.`,
      },
      {
        question: `Mi a meredeksége az $A(1; 2)$ és $B(4; 8)$ pontokon átmenő egyenesnek?`,
        options: ['$a = 3$', '$a = \\frac{1}{2}$', '$a = 2$'],
        correct: 2,
        feedback: `A lépcső-módszerrel: $a = \\frac{8 - 2}{4 - 1} = \\frac{6}{3} = \\mathbf{2}$.`,
      },
      {
        question: `Rajta van-e a $P(3; 5)$ pont az $f(x) = 2x - 1$ függvény grafikonján?`,
        options: ['Nem, mert $f(3) = 7$', 'Igen, mert $f(3) = 5$', 'Nem lehet eldönteni ábra nélkül'],
        correct: 1,
        feedback: `Behelyettesítve $x = 3$-at: $f(3) = 2 \\cdot 3 - 1 = 6 - 1 = 5$, ami megegyezik $y = 5$-tel, tehát **igen**!`,
      },
      {
        question: `Melyik egyenes párhuzamos az $y = -2x + 5$ egyenessel?`,
        options: ['$y = 2x + 5$', '$y = 5x - 2$', '$y = -2x - 1$'],
        correct: 2,
        feedback: `Párhuzamos egyenesek meredeksége egyenlő ($a = -2$), csak a $b$ eltérő: **$y = -2x - 1$**.`,
      },
      {
        question: `Hány területegység az $f(x) = 2x - 6$ egyenes és a két koordinátatengely által közrezárt háromszög területe?`,
        options: ['$9$', '$18$', '$6$'],
        correct: 0,
        feedback: `Az $y$-tengelymetszet $(0; -6)$ (befogó: $6$), az $x$-tengelymetszet $(3; 0)$ (befogó: $3$). Terület: $\\frac{6 \\cdot 3}{2} = \\mathbf{9}$ területegység.`,
      },
      {
        question: `Egy $100$ literes tartályból percenként $5$ liter víz folyik ki: $V(t) = 100 - 5t$. Hány perc múlva ürül ki teljesen?`,
        options: ['$15$ perc', '$20$ perc', '$25$ perc'],
        correct: 1,
        feedback: `Kiürüléskor $V(t) = 0 \\implies 100 - 5t = 0 \\implies 5t = 100 \\implies t = \\mathbf{20}$ perc (ez a függvény zérushelye).`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Kidolgozott felvételi mintapéldák: egyenlet felírása grafikonról és két pontból, eltolás, zérushely, pont illeszkedése, párhuzamosság, metszéspont, háromszögterület és hétköznapi díjcsomag-modellek pontozott 8. osztályos feladatokkal.`,
  },
];
