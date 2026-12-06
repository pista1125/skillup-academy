import type { ExamType, LessonBlock } from '../../../types';
import {
  BalanceMeanFigure,
  ModeFrequencyBars,
  RangeAndOutlierLine,
  SortedMedianStrip,
  WeightedMeanTable,
} from './figures';

// Szintek (ez az altéma a 6. és a 8. osztályos felvételin szerepel)
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_HATODIK = [
  `**Számtani átlag:** az adatok összegét elosztjuk az adatok darabszámával ($\\text{átlag} = \\frac{\\text{összeg}}{\\text{darabszám}}$). Szemléletesen: ha minden adatot **kiegyenlítenénk** egyformára, ez lenne a közös érték.`,
  `**Átlag táblázatból és diagramból:** először számold ki a **teljes összeget** (gyakorisági táblázatban minden értéket szorozz meg a darabszámával!), majd oszd el az **összes adat** darabszámával — ne a sorok vagy kategóriák számával!`,
  `**Hiányzó adat az átlagból:** az összeg mindig $\\text{átlag} \\cdot \\text{darabszám}$. Számold ki a kívánt összértéket, majd vond ki belőle az ismert adatok összegét!`,
  `**Módusz:** a **leggyakrabban előforduló érték** (a legmagasabb oszlop alatti érték, nem maga a darabszám!). Egy adatsornak több módusza is lehet, ha holtverseny van, vagy nincs módusza, ha minden érték ugyanannyiszor szerepel.`,
  `**Terjedelem:** a legnagyobb és a legkisebb adat különbsége ($T = \\max - \\min$). Megmutatja, mennyire szóródnak szét az adatok.`,
];

const SUMMARY_NYOLCADIK = [
  ...SUMMARY_HATODIK,
  `**Medián:** a **növekvő (vagy csökkenő) sorba rendezett** adatsor középső eleme. Páratlan ($n$) elemszámnál a $\\frac{n + 1}{2}$-edik elem; páros elemszámnál a két középső elem ($\frac{n}{2}$-edik és $\\frac{n}{2} + 1$-edik) **számtani átlaga**. Soha ne felejtsd el a rendezést!`,
  `**Súlyozott átlag:** gyakorisági táblázatból $\\bar{x} = \\frac{\\sum x_i \\cdot f_i}{\\sum f_i}$. Két csoport egyesített átlaga **nem** a két átlag átlaga (kivéve, ha egyforma létszámúak): mindig $\\frac{S_1 + S_2}{n_1 + n_2}$!`,
  `**Új adat és transzformáció:** ha minden adathoz hozzáadunk $c$-t, az átlag, a medián és a módusz is $+c$-vel nő, a terjedelem **nem változik**. Ha minden adatot megszorzunk $k > 0$-val, **mindegyik** (a terjedelem is!) $k$-szorosára nő. Új adat akkor növeli az átlagot, ha nagyobb a régi átlagnál.`,
  `**Kiugró érték:** a **számtani átlag** és a **terjedelem** nagyon érzékeny egyetlen szélsőséges adatra, míg a **medián** és a **módusz** szinte egyáltalán nem mozdul el tőle.`,
];

/**
 * 11.3 Középértékek: átlag, medián, módusz, terjedelem – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const kozepertekekTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: HATODIK,
    body: `A 6. osztályos felvételin gyakran kapsz táblázatokat, oszlopdiagramokat vagy rövid számsorokat, amelyekről egyetlen jellemző számot kell mondanod: mennyi az **átlag**, melyik a **leggyakoribb érték (módusz)**, mekkora a különbség a legnagyobb és a legkisebb adat között (**terjedelem**), vagy mekkora a **hiányzó adat**, ha az átlag adott. Ebben a leckében biztos, gyors számolási fogásokat kapsz mindegyikhez.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin a statisztikai mutatók (**átlag, medián, módusz, terjedelem**) szinte minden évben megjelennek — sokszor egyetlen adatsorra vagy gyakorisági táblázatra kérdezve egyszerre több mutatót is. A képletek mellett kulcsfontosságú, hogy tudd kezelni a **súlyozott és egyesített átlagot**, a **hiányzó vagy újonnan érkező adat** hatását, és meg tudd ítélni, **kiugró érték** esetén melyik középérték ad megbízható képet.`,
  },

  // ── 1. A számtani átlag: képlet és kiegyenlítés ───────────────
  { type: 'section', title: 'A számtani átlag: képlet és kiegyenlítés' },
  {
    type: 'definition',
    term: 'Számtani átlag',
    body: `Egy adatsor **számtani átlagát** úgy kapjuk meg, hogy az összes adatot összeadjuk, majd az összeget elosztjuk az adatok darabszámával:
$$
\\text{átlag} = \\frac{\\text{adatok összege}}{\\text{adatok darabszáma}} = \\frac{x_1 + x_2 + \\dots + x_n}{n}
$$

*Példa:* a $3; 5; 8; 8$ adatsor átlaga:
$$
\\frac{3 + 5 + 8 + 8}{4} = \\frac{24}{4} = 6
$$`,
  },
  {
    type: 'text',
    body: `A képlet mellett nagyon hasznos a **kiegyenlítés (mérleg) szemlélet**: képzeld el, hogy az adatok oszlopok, és a magasabb oszlopok tetejéről annyit „töltesz át” az alacsonyabbakba, hogy minden oszlop pontosan egyforma magas legyen. Ez a közös magasság az átlag! Emiatt az átlag feletti többletek összege mindig **pontosan egyenlő** az átlag alatti hiányok összegével.`,
  },
  {
    type: 'figure',
    figure: (
      <BalanceMeanFigure
        items={[
          { label: '1. adat', value: 3 },
          { label: '2. adat', value: 5 },
          { label: '3. adat', value: 8 },
          { label: '4. adat', value: 8 },
        ]}
        mean={6}
        showBalanceDiffs
        title="Átlag mint kiegyenlítés: 3, 5, 8, 8"
        footerText="Többletek: (+2) + (+2) = +4  |  Hiányok: (−3) + (−1) = −4  →  egyensúlyban!"
      />
    ),
    caption: 'A két 8-as oszlop összesen +4 többletet ad le, ami pontosan feltölti a 3-as (−3) és az 5-ös (−1) oszlopot a 6-os átlagvonalig.',
  },
  {
    type: 'rule',
    title: 'Három gyors ellenőrző szabály az átlaghoz',
    body: `1. Az átlag **mindig** a legkisebb és a legnagyobb adat között van (legfeljebb egyenlő velük, ha minden adat azonos): $\\min \\le \\text{átlag} \\le \\max$.
2. Az átlagnak **nem kell** az adatsor egyik elemének lennie (a $3; 5; 8; 8$ sorban a $6$ nem is szerepel!).
3. Az átlag lehet **tört vagy tizedes tört** akkor is, ha minden adat egész szám (pl. $4; 5$ átlaga $4{,}5$).`,
  },
  {
    type: 'tip',
    title: 'Fejszámolós „eltérés-módszer” nagy számoknál',
    body: `Ha a számok közel vannak egymáshoz (pl. $98; 103; 101; 97; 106$), válassz egy kényelmes **alapszámot** (itt $100$-at), és csak az eltéréseket átlagold!
- Eltérések $100$-tól: $-2; +3; +1; -3; +6$.
- Eltérések összege: $-2 + 3 + 1 - 3 + 6 = +5$.
- Átlagos eltérés: $5 : 5 = +1$, tehát az átlag $100 + 1 = \\mathbf{101}$!`,
  },

  // ── 2. Átlag leolvasása táblázatból és diagramból ─────────────
  { type: 'section', title: 'Átlag leolvasása táblázatból és diagramból' },
  {
    type: 'text',
    body: `A felvételin az adatokat ritkán sorolják fel sima listában — sokkal gyakoribb, hogy **oszlopdiagramból** vagy **táblázatból** kell leolvasnod őket. Két alapvetően különböző elrendezésre figyelj:
- **Egyedi értékek diagramja** (pl. hétfőtől péntekig eladott könyvek száma): minden oszlop egy-egy adat, így az oszlopok magasságait összeadod, és elosztod az oszlopok számával.
- **Gyakorisági táblázat** (pl. hány tanuló kapott 3-ast, 4-est, 5-öst): itt egy sor **több azonos adatot** tömörít!`,
  },
  {
    type: 'figure',
    figure: (
      <BalanceMeanFigure
        items={[
          { label: 'Hétfő', value: 4 },
          { label: 'Kedd', value: 6 },
          { label: 'Szerda', value: 5 },
          { label: 'Csüt.', value: 9 },
          { label: 'Péntek', value: 6 },
        ]}
        mean={6}
        title="Eladott jegyek száma naponta (egyedi értékek)"
        footerText="Összeg: 4 + 6 + 5 + 9 + 6 = 30  |  Napok száma: 5  →  átlag = 30 : 5 = 6"
      />
    ),
    caption: 'Egyedi értékek oszlopdiagramjánál az oszlopmagasságok összegét osztjuk az oszlopok számával.',
  },
  {
    type: 'figure',
    figure: (
      <WeightedMeanTable
        headers={['Osztályzat', 'Tanulók (fő)', 'Szorzat']}
        rows={[
          { value: '3', frequency: '2', product: '3 · 2 = 6' },
          { value: '4', frequency: '5', product: '4 · 5 = 20' },
          { value: '5', frequency: '3', product: '5 · 3 = 15' },
        ]}
        totalFrequency="10 fő"
        totalProduct="41"
        title="Dolgozatjegyek táblázata (gyakorisági táblázat)"
        footerText="Átlag = 41 : 10 = 4,1  (NEM (3 + 4 + 5) : 3 = 4!)"
      />
    ),
    caption: 'Gyakorisági táblázatban minden osztályzatot meg kell szorozni azzal, hányan kapták, majd a tanulók összlétszámával osztunk.',
  },
  {
    type: 'rule',
    title: 'Kétféle táblázat és diagram — így döntsd el, mivel osztasz!',
    body: `1. **Egyedi értékek** (pl. napok, hónapok, versenyzők eredményei): az értékek összegét elosztod a **kategóriák (oszlopok) számával**.
2. **Gyakorisági táblázat / diagram** (pl. hány tanuló kapott egy-egy jegyet): előbb minden értéket megszorzol a **gyakoriságával**, ezeket összeadod, majd elosztod a **gyakoriságok összegével** (összes fő / darab).`,
  },
  {
    type: 'mistake',
    title: 'A sorok számával oszt a darabszám helyett',
    wrong: `„A táblázatban 3-as, 4-es és 5-ös jegyek vannak, ezért az átlag $(3 + 4 + 5) : 3 = 4$.”`,
    why: `Így figyelmen kívül hagytad, hogy 4-est öten kaptak, 5-öst hárman, 3-ast pedig csak ketten! Az $5$-ösök és $4$-esek nagyobb súllyal szerepelnek, mint a $3$-asok.`,
    right: `Szorozz gyakorisággal: $(3 \\cdot 2 + 4 \\cdot 5 + 5 \\cdot 3) : (2 + 5 + 3) = 41 : 10 = \\mathbf{4{,}1}$.`,
  },

  // ── 3. Hiányzó adat kiszámítása az átlagból ──────────────────
  { type: 'section', title: 'Hiányzó adat kiszámítása az átlagból' },
  {
    type: 'rule',
    title: 'Az összeg-visszafejtés képlete',
    body: `Az átlag képletét megfordítva azonnal megkapjuk az adatok teljes összegét:
$$
\\text{adatok összege} = \\text{átlag} \\cdot \\text{darabszám}
$$
Ha $n$ adat átlaga ismert, és $n - 1$ adatot ismersz, akkor a hiányzó adat:
$$
\\text{hiányzó adat} = (\\text{átlag} \\cdot n) - (\\text{ismert adatok összege})
$$`,
  },
  {
    type: 'figure',
    figure: (
      <BalanceMeanFigure
        items={[
          { label: '1. kör', value: 12 },
          { label: '2. kör', value: 16 },
          { label: '3. kör', value: 14 },
          { label: '4. kör', value: null, placeholderHeight: 18 },
        ]}
        mean={15}
        maxValue={22}
        title="4 kör átlaga 15 pont — mennyi a 4. kör?"
        footerText="Kellő összeg: 15 · 4 = 60  |  Eddig: 12 + 16 + 14 = 42  →  4. kör = 60 − 42 = 18"
      />
    ),
    caption: 'A 4 kör összpontszáma 15 · 4 = 60 kell legyen. Mivel az első három kör 42 pontot adott, a negyedik körben 18 pontra van szükség.',
  },
  {
    type: 'text',
    body: `Ugyanez a kiegyenlítés szemlélettel fejben is megy: a $15$-ös átlaghoz képest az első három kör eltérése $-3$, $+1$ és $-1$, ami együtt $-3$. Ahhoz, hogy a mérleg egyensúlyban legyen, a negyedik körnek $+3$ többletet kell hoznia: $15 + 3 = \\mathbf{18}$. Mindkét módszer pontosan ugyanazt adja!`,
  },
  {
    type: 'mistake',
    levels: HATODIK,
    title: 'Elfelejti beleszámolni a hiányzó adatot a darabszámba',
    wrong: `„Három dolgozatom jegye $4; 3; 5$. Hányast kell írnom a negyedikre, hogy az átlagom $4{,}25$ legyen? $3 \\cdot 4{,}25 = 12{,}75$…”`,
    why: `A negyedik dolgozat után már **$4$** jegyed lesz, nem $3$! A célátlagot mindig a **teljes (új) darabszámmal** kell megszorozni.`,
    right: `Négy jegy összege kell legyen: $4 \\cdot 4{,}25 = 17$. Az első három összege $4 + 3 + 5 = 12$, így a negyedik jegy $17 - 12 = \\mathbf{5}$.`,
  },
  {
    type: 'tip',
    title: 'Azonnali ellenőrzés visszaszámolással',
    body: `Miután megkaptad a hiányzó adatot, add hozzá az ismert adatokhoz, és oszd el az összes darabszámmal! Ha pontosan a feladatban megadott átlag jön ki, biztosan hibátlan a számolásod.`,
  },

  // ── 4. A módusz: a leggyakoribb érték ────────────────────────
  { type: 'section', title: 'A módusz: a leggyakoribb érték' },
  {
    type: 'definition',
    term: 'Módusz',
    body: `Egy adatsor **módusza** az a **leggyakrabban előforduló érték** (vagy kategória), amely a legtöbbször szerepel a mintában.
- **Egyetlen módusz** (*unimodális*): egyetlen érték fordul elő a legtöbbször.
- **Több módusz** (*bimodális / multimodális*): ha két vagy több érték holtversenyben, ugyanannyiszor a leggyakoribb, akkor **mindegyik** módusz.
- **Nincs módusz:** ha minden előforduló érték pontosan ugyanannyiszor szerepel (például mindegyik egyszer: $2; 5; 7; 9$).`,
  },
  {
    type: 'figure',
    figure: (
      <ModeFrequencyBars
        items={[
          { label: '36', count: 2 },
          { label: '37', count: 5 },
          { label: '38', count: 8 },
          { label: '39', count: 4 },
          { label: '40', count: 1 },
        ]}
        title="Egy osztály cipőméretei (egymóduszú)"
        xAxisLabel="Cipőméret"
        yAxisLabel="fő"
        footerText="A legtöbben 38-as cipőt hordanak (8 fő) → a módusz a 38 (NEM a 8!)."
      />
    ),
    caption: 'A módusz mindig a vízszintes tengelyről leolvasható érték (38), nem pedig a legmagasabb oszlop magassága (8).',
  },
  {
    type: 'figure',
    figure: (
      <ModeFrequencyBars
        items={[
          { label: '1', count: 1 },
          { label: '2', count: 3 },
          { label: '3', count: 6 },
          { label: '4', count: 4 },
          { label: '5', count: 6 },
        ]}
        title="Holtverseny a csúcson (kétmóduszú adatsor)"
        xAxisLabel="Osztályzat"
        yAxisLabel="fő"
        footerText="A 3-as és az 5-ös is 6-szor fordul elő → két módusz van: 3 és 5."
      />
    ),
    caption: 'Ha több értéknek is azonos a maximális gyakorisága, mindegyikük módusz.',
  },
  {
    type: 'mistake',
    title: 'A gyakoriságot adja meg a módusz helyett',
    wrong: `„A $38$-as cipőméret $8$-szor fordul elő, ez a legtöbb, tehát a módusz $8$.”`,
    why: `A $8$ a **gyakoriság** (hányan hordják), nem maga a cipőméret! A módusz mindig az adatsor egyik tényleges értéke.`,
    right: `A leggyakoribb cipőméret a **$38$**, ennek gyakorisága $8$. Tehát a módusz **$38$**.`,
  },

  // ── 5. A terjedelem: a szóródás legegyszerűbb mérőszáma ──────
  { type: 'section', title: 'A terjedelem: a szóródás legegyszerűbb mérőszáma' },
  {
    type: 'definition',
    term: 'Terjedelem',
    body: `Egy adatsor **terjedelme** ($T$) a legnagyobb és a legkisebb adat különbsége:
$$
T = \\max - \\min
$$
A terjedelem **nem középérték**, hanem azt mutatja meg, mekkora sávban szóródnak szét az adatok. Mindig nemnegatív ($T \\ge 0$); pontosan akkor $0$, ha minden adat egyenlő.`,
  },
  {
    type: 'figure',
    figure: (
      <RangeAndOutlierLine
        values={[11, 14, 15, 17, 17, 20, 23]}
        minTick={10}
        maxTick={24}
        tickStep={2}
        title="Egy hét délutáni hőmérsékletei (°C)"
        footerText="min = 11 °C, max = 23 °C  →  terjedelem = 23 − 11 = 12 °C"
      />
    ),
    caption: 'A terjedelem a számegyenesen a legbaloldalibb és a legjobboldalibb adat távolsága.',
  },
  {
    type: 'tip',
    title: 'Negatív számoknál figyelj az előjelre!',
    body: `Ha az adatok között **negatív szám** is van (pl. téli hőmérsékletek: $-4\\,^\\circ\\text{C}; -1\\,^\\circ\\text{C}; 3\\,^\\circ\\text{C}; 5\\,^\\circ\\text{C}$), a terjedelem:
$$
T = 5 - (-4) = 5 + 4 = \\mathbf{9\\,^\\circ\\text{C}}
$$
Soha ne $5 - 4 = 1$-et számolj: a $-4$ és a $+5$ közötti távolság $9$ egység!`,
  },

  // ── 6. A medián: a középső adat (8. osztály) ─────────────────
  { type: 'section', levels: NYOLCADIK, title: 'A medián: a középső adat (páratlan és páros elemszám)' },
  {
    type: 'definition',
    levels: NYOLCADIK,
    term: 'Medián',
    body: `A **medián** a **nagyság szerint sorba rendezett** (növekvő vagy csökkenő) adatsor középső értéke: az adatok legalább fele kisebb vagy egyenlő nála, és legalább fele nagyobb vagy egyenlő nála.
- **Páratlan** darabszámú ($n$) adatnál egyetlen középső elem van: a $\\frac{n + 1}{2}$-edik adat.
- **Páros** darabszámú ($n$) adatnál két középső elem van (az $\\frac{n}{2}$-edik és az $\\frac{n}{2} + 1$-edik): a medián ezek **számtani átlaga**.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <SortedMedianStrip
        values={[4, 6, 9, 11, 15]}
        medianLabel="medián = 9 (a 3. elem)"
        title="Páratlan elemszám (n = 5): egyetlen középső elem"
      />
    ),
    caption: '5 rendezett adatnál (5 + 1) : 2 = 3, tehát a 3. elem a medián. Előtte is 2 adat áll, utána is 2.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <SortedMedianStrip
        values={[3, 5, 6, 10, 12, 14]}
        medianLabel="medián = (6 + 10) : 2 = 8"
        title="Páros elemszám (n = 6): a két középső elem átlaga"
      />
    ),
    caption: '6 rendezett adatnál a 3. és a 4. elem (6 és 10) van középen, a medián az átlaguk: 8.',
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Elfelejti sorba rendezni az adatsort medián előtt',
    wrong: `„A $12; 3; 9; 20; 5$ adatsor középső eleme a $9$, tehát a medián $9$.”`,
    why: `A $9$ csak az eredeti, rendezetlen felsorolásban állt a 3. helyen! Nagyság szerint rendezve: $3; 5; 9; 12; 20$ — itt véletlenül épp a $9$ maradt középen, de a $12; 3; 20; 9; 5$ sorban a középső helyen álló $20$ nyilván **nem** lehet medián, hiszen a legnagyobb adat!`,
    right: `Mindig **rendezd növekvő sorba** (ismétlődésekkel együtt!), és csak ezután keresd meg a középső elem(ek)et!`,
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Medián nagy gyakorisági táblázatból (sorszámozással)',
    body: `Ha $n = 25$ tanuló jegyei táblázatban vannak, nem kell kiírnod mind a $25$ számot!
1. Számold ki a középső sorszámot: $\\frac{25 + 1}{2} = 13$-adik adat.
2. Add össze sorban a gyakoriságokat (**halmozott gyakoriság**): pl. 1-es: $2$ fő (1–2. hely), 2-es: $4$ fő (3–6. hely), 3-as: $5$ fő (7–11. hely), 4-es: $8$ fő (12–19. hely).
3. A $13$-adik adat a $12$–$19$. sávba esik, tehát a medián **$4$**! Páros $n$-nél (pl. $n = 20$) a $10$-edik és a $11$-edik adat átlagát vedd!`,
  },

  // ── 7. Súlyozott átlag és gyakorisági táblázat (8. osztály) ──
  { type: 'section', levels: NYOLCADIK, title: 'Súlyozott átlag és gyakorisági táblázat' },
  {
    type: 'definition',
    levels: NYOLCADIK,
    term: 'Súlyozott számtani átlag',
    body: `Ha az $x_1; x_2; \\dots; x_k$ értékek $f_1; f_2; \\dots; f_k$ **gyakorisággal** (vagy **súllyal**) szerepelnek, akkor a **súlyozott átlag**:
$$
\\bar{x} = \\frac{x_1 \\cdot f_1 + x_2 \\cdot f_2 + \\dots + x_k \\cdot f_k}{f_1 + f_2 + \\dots + f_k}
$$
Ugyanez a képlet működik akkor is, ha a súlyok **százalékok** (pl. írásbeli $60\\%$, szóbeli $40\\%$) vagy **témazáró-szorzók** (dupla súlyú dolgozat: $f = 2$).`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <WeightedMeanTable
        headers={['Jegy (x)', 'Tanulók (f)', 'Szorzat (x · f)']}
        rows={[
          { value: '2', frequency: '2', product: '4' },
          { value: '3', frequency: '5', product: '15' },
          { value: '4', frequency: '9', product: '36', highlight: true },
          { value: '5', frequency: '4', product: '20' },
        ]}
        totalFrequency="20"
        totalProduct="75"
        title="20 fős csoport témazáró jegyei (súlyozott átlag)"
        footerText="Átlag = 75 : 20 = 3,75  |  Módusz = 4  |  Medián = (4 + 4) : 2 = 4"
      />
    ),
    caption: 'A táblázatból egyetlen pillantással leolvasható mindhárom középérték: átlag = 75/20 = 3,75; módusz = 4; medián (10. és 11. adat) = 4.',
  },

  // ── 8. Két csoport egyesített átlaga (8. osztály) ────────────
  { type: 'section', levels: NYOLCADIK, title: 'Két csoport egyesített átlaga' },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Egyesített átlag két különböző létszámú csoportból',
    body: `Ha az 1. csoportban $n_1$ adat átlaga $\\bar{x}_1$, a 2. csoportban $n_2$ adat átlaga $\\bar{x}_2$, akkor az egyesített csoport átlaga:
$$
\\bar{x}_{\\text{össz}} = \\frac{n_1 \\cdot \\bar{x}_1 + n_2 \\cdot \\bar{x}_2}{n_1 + n_2}
$$
**Fontos:** az egyesített átlag **mindig közelebb húz** a nagyobb létszámú csoport átlagához! Csak akkor egyenlő $\\frac{\\bar{x}_1 + \\bar{x}_2}{2}$-vel, ha $n_1 = n_2$.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <BalanceMeanFigure
        items={[
          { label: '8.a (10 fő)', value: 4.4 },
          { label: '8.b (30 fő)', value: 3.6 },
        ]}
        mean={3.8}
        meanLabel="össz: 3,8"
        maxValue={5.2}
        title="Két csoport egyesített átlaga (eltérő létszám!)"
        footerText="(10 · 4,4 + 30 · 3,6) : 40 = 152 : 40 = 3,8  (a nagyobb létszámú 8.b felé húz!)"
      />
    ),
    caption: 'A 8.b háromszor annyian van, mint a 8.a, ezért a közös átlag (3,8) sokkal közelebb áll a 3,6-hoz, mint a 4,4-hez.',
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Átlagok átlagát számol eltérő létszámú csoportokra',
    wrong: `„A 10 fős 8.a átlaga $4{,}4$, a 30 fős 8.b átlaga $3{,}6$, tehát a közös átlag $(4{,}4 + 3{,}6) : 2 = 4{,}0$.”`,
    why: `Így a $10$ fős és a $30$ fős csoportot egyforma súllyal számoltad, pedig a 8.b háromszor annyi diákot jelent!`,
    right: `Számold ki a két csoport **összegét** külön: $S_1 = 10 \\cdot 4{,}4 = 44$, $S_2 = 30 \\cdot 3{,}6 = 108$. Közös átlag: $(44 + 108) : (10 + 30) = 152 : 40 = \\mathbf{3{,}8}$.`,
  },

  // ── 9. Új adat és minden adat változásának hatása (8. osztály)
  { type: 'section', levels: NYOLCADIK, title: 'Új adat és minden adat változásának hatása' },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Hogyan reagálnak a mutatók az adatok átalakítására?',
    body: `**1. Minden adathoz hozzáadunk (vagy kivonunk) ugyanannyit ($x_i \\to x_i + c$):**
- Az **átlag**, a **medián** és a **módusz** is pontosan $+c$-vel változik.
- A **terjedelem nem változik!** (Mert $(\\max + c) - (\\min + c) = \\max - \\min$.)

**2. Minden adatot megszorzunk ugyanazzal a $k > 0$ számmal ($x_i \\to k \\cdot x_i$):**
- Az **átlag**, a **medián**, a **módusz** és a **terjedelem is** pontosan a $k$-szorosára változik!

**3. Egyetlen új $u$ adat érkezik az adatsorba:**
- Ha $u > \\bar{x}$, az átlag **nő**; ha $u = \\bar{x}$, az átlag **nem változik**; ha $u < \\bar{x}$, az átlag **csökken**.
- A terjedelem csak akkor nő, ha $u < \\min$ vagy $u > \\max$; különben nem változik.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Gyors számpélda:** vegyük a $2; 4; 4; 6; 9$ adatsort (átlag $= 5$, medián $= 4$, módusz $= 4$, terjedelem $= 7$).
- Ha minden számhoz hozzáadunk $10$-et ($12; 14; 14; 16; 19$): átlag $= 15$, medián $= 14$, módusz $= 14$, terjedelem $= 19 - 12 = \\mathbf{7}$ (maradt!).
- Ha minden számot megduplázunk ($4; 8; 8; 12; 18$): átlag $= 10$, medián $= 8$, módusz $= 8$, terjedelem $= 18 - 4 = \\mathbf{14}$ (megduplázódott!).
- Ha érkezik egy hatodik adat, a $5$ (pont a régi átlag!): az új átlag $(25 + 5) : 6 = \\mathbf{5}$ (nem változott!).`,
  },

  // ── 10. Kiugró érték: melyik középérték mit mutat? (8. osztály)
  { type: 'section', levels: NYOLCADIK, title: 'Kiugró érték: melyik középérték mit mutat?' },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `Képzelj el $5$ barátot, akiknek a havi zsebpénze ezer forintban: $4; 5; 5; 6; 30$. A $30$ ezer Ft egy **kiugró érték** (szélsőségesen eltér a többitől). Nézzük meg, mit mond a négy mutató:
- **Módusz:** $5$ ezer Ft (leggyakoribb).
- **Medián:** $5$ ezer Ft (középső adat).
- **Átlag:** $(4 + 5 + 5 + 6 + 30) : 5 = 50 : 5 = \\mathbf{10}$ ezer Ft — pedig $5$-ből $4$ gyereknek még $6$ ezer Ft-ja sincs!
- **Terjedelem:** $30 - 4 = 26$ ezer Ft (a kiugró érték hatalmasra növeli).`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <RangeAndOutlierLine
        values={[4, 5, 5, 6, 30]}
        minTick={0}
        maxTick={32}
        tickStep={5}
        showRange
        meanValue={10}
        medianValue={5}
        outlierValue={30}
        title="Kiugró érték hatása: 4, 5, 5, 6, 30 (ezer Ft)"
        footerText="A 30-as kiugró adat az átlagot 10-re húzza el, a medián (5) viszont mozdulatlan marad!"
      />
    ),
    caption: 'Kiugró érték jelenlétében a medián sokkal hitelesebben jellemzi a tipikus értéket, mint a számtani átlag.',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Mikor melyik középértéket válasszuk?',
    body: `- **Számtani átlag:** ha az adatok egyenletesen helyezkednek el (nincs kiugró érték), és az **összérték** fontos (pl. átlagsebesség, összpontszám, havi fogyasztás).
- **Medián:** ha vannak **kiugró értékek** (pl. fizetések, lakásárak, zsebpénzek), mert nem érzékeny a szélsőséges adatokra.
- **Módusz:** ha a **leggyakoribb** méretre, típusra vagy nem számszerű adatra (pl. kedvenc szín, legkelendőbb cipőméret) vagyunk kíváncsiak.`,
  },

  // ── Összefoglalás és villámkérdések ──────────────────────────
  {
    type: 'summary',
    levels: HATODIK,
    items: SUMMARY_HATODIK,
  },
  {
    type: 'summary',
    levels: NYOLCADIK,
    items: SUMMARY_NYOLCADIK,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Mennyi a $6; 10; 14; 18$ számok számtani átlaga?`,
        options: ['$11$', '$12$', '$13$', '$14$'],
        correct: 1,
        feedback: `Összegük $6 + 10 + 14 + 18 = 48$, négy adat van, tehát az átlag $48 : 4 = 12$.`,
      },
      {
        question: `Négy szám átlaga $9$. Az első három szám $7$, $8$ és $11$. Mennyi a negyedik szám?`,
        options: ['$8$', '$9$', '$10$', '$11$'],
        correct: 2,
        feedback: `A négy szám összege $4 \\cdot 9 = 36$. Az első három összege $7 + 8 + 11 = 26$, így a negyedik $36 - 26 = 10$.`,
      },
      {
        question: `Egy adatsor elemei: $2; 5; 3; 5; 7; 5; 2$. Mennyi a módusz?`,
        options: ['$2$', '$3$', '$5$', '$7$'],
        correct: 2,
        feedback: `Az $5$-ös fordul elő a legtöbbször ($3$-szor), így a módusz $5$ (nem a $3$!).`,
      },
      {
        question: `Mennyi a $-3; 2; 0; 8; 4$ adatsor terjedelme?`,
        options: ['$5$', '$8$', '$11$', '$14$'],
        correct: 2,
        feedback: `A legnagyobb adat $8$, a legkisebb $-3$, ezért $T = 8 - (-3) = 11$.`,
      },
      {
        levels: NYOLCADIK,
        question: `Mennyi a $14; 3; 8; 10; 5; 12$ adatsor mediánja?`,
        options: ['$8$', '$9$', '$9{,}5$', '$10$'],
        correct: 1,
        feedback: `Sorba rendezve: $3; 5; 8; 10; 12; 14$. Páros ($6$) elemszámnál a 3. és 4. elem átlaga: $(8 + 10) : 2 = 9$.`,
      },
      {
        levels: NYOLCADIK,
        question: `Egy $10$ fős csoport átlaga $4$, egy $20$ fős csoport átlaga $7$. Mennyi az egyesített csoport átlaga?`,
        options: ['$5{,}5$', '$6$', '$6{,}5$', '$5$'],
        correct: 1,
        feedback: `Összérték: $10 \\cdot 4 + 20 \\cdot 7 = 40 + 140 = 180$. Összlétszám: $30$. Egyesített átlag: $180 : 30 = 6$.`,
      },
      {
        levels: NYOLCADIK,
        question: `Ha egy adatsor minden eleméhez hozzáadunk $5$-öt, melyik mutató NEM változik?`,
        options: ['Az átlag', 'A medián', 'A módusz', 'A terjedelem'],
        correct: 3,
        feedback: `Az átlag, a medián és a módusz is $5$-tel nő, a terjedelem viszont változatlan marad: $(\\max + 5) - (\\min + 5) = \\max - \\min$.`,
      },
      {
        levels: NYOLCADIK,
        question: `Egy cég 5 dolgozójának fizetése: $300; 320; 320; 360; 1200$ ezer Ft. Melyik középérték jellemzi legjobban a tipikus fizetést?`,
        options: ['A számtani átlag (500 ezer Ft)', 'A medián (320 ezer Ft)', 'A terjedelem (900 ezer Ft)', 'Egyik sem használható'],
        correct: 1,
        feedback: `Az $1200$ ezer Ft-os kiugró érték erősen felhúzza a számtani átlagot ($500$-ra), a medián ($320$) viszont valós képet ad a tipikus fizetésről.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Nézd meg a kidolgozott feladatokat: táblázatos és diagramos átlagszámítás, hiányzó adat, medián, egyesített átlag és felvételi mintafeladatok!`,
  },
];
