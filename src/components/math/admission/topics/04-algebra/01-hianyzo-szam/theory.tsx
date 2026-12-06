import type { ExamType, LessonBlock } from '../../../types';
import {
  BalanceScale,
  CrossGridPuzzle,
  FactFamily,
  InverseMachineChain,
  NumberLineJump,
  NumberPyramid,
  PartWholeBar,
  ShapePuzzleCard,
} from './figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

/**
 * 4.1 Hiányzó szám, nyitott mondatok, alakzatok értéke – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const hianyzoSzamTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `A 4. osztályosok felvételijén szinte minden évben szerepel **hiányzó számos**, **számpiramisos**, **keresztrejtvényes** vagy **„alakzatok értéke”** feladat, gyakran rögtön a 2. feladatként! Ezeknél még nincs szükség bonyolult betűs egyenletekre: a műveletek jelentését, a **visszafelé gondolkodást** és a **visszahelyettesítéses ellenőrzést** használjuk.`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `A 6. és 8. osztályosok felvételijén a hiányzó számos feladatok már **több lépésesek**, gyakran két vagy három ismeretlen **alakzatot** kell meghatározni belőlük, vagy összetett **műveleti sorrendes** nyitott mondatot kell visszafejteni. Ez a témakör a közvetlen híd az aritmetika és az igazi **egyenletmegoldás** között.`,
  },

  // ── 1. Nyitott mondatok és a hiányzó szám helye ──────────────
  { type: 'section', title: 'Nyitott mondatok és a hiányzó szám helye' },
  {
    type: 'definition',
    term: 'Nyitott mondat és megoldás',
    body: `Matematikai kijelentéseink háromfélék lehetnek:
- **Igaz állítás:** $12 + 8 = 20$ (mindig igaz).
- **Hamis állítás:** $12 + 8 = 25$ (mindig hamis).
- **Nyitott mondat:** olyan egyenlőség (vagy egyenlőtlenség), amelyben egy vagy több szám helyén **üres négyzet** ($\\square$), **kérdőjel** ($?$), **alakzat** ($\\triangle, \\bigcirc$) vagy **betű** ($x$) áll: például $\\square + 7 = 15$ vagy $4 \\cdot \\square = 36$.

A nyitott mondat **megoldása** az a szám, amelyet a jel helyére írva **igaz állítást** kapunk. Például a $\\square + 7 = 15$ nyitott mondat megoldása $\\square = 8$, mert $8 + 7 = 15$ igaz.`,
  },
  {
    type: 'text',
    body: `Nagyon fontos megfigyelni, **hol áll az ismeretlen** a műveletben, mert ettől függ, hogyan számoljuk ki!

| Művelet | Az ismeretlen helye | Hogyan számoljuk ki? | Példa |
|---|---|---|---|
| Összeadás | $\\square + a = b$ vagy $a + \\square = b$ | Kivonással: $\\square = b - a$ | $\\square + 18 = 45 \\implies \\square = 45 - 18 = 27$ |
| Kivonás (elöl) | $\\square - a = b$ (kisebbítendő) | Összeadással: $\\square = b + a$ | $\\square - 19 = 34 \\implies \\square = 34 + 19 = 53$ |
| Kivonás (hátul) | $a - \\square = b$ (kivonandó) | **Kivonással:** $\\square = a - b$ | $63 - \\square = 25 \\implies \\square = 63 - 25 = 38$ |
| Szorzás | $\\square \\cdot a = b$ vagy $a \\cdot \\square = b$ | Osztással: $\\square = b : a$ | $4 \\cdot \\square = 36 \\implies \\square = 36 : 4 = 9$ |
| Osztás (elöl) | $\\square : a = b$ (osztandó) | Szorzással: $\\square = b \\cdot a$ | $\\square : 6 = 8 \\implies \\square = 8 \\cdot 6 = 48$ |
| Osztás (hátul) | $a : \\square = b$ (osztó) | **Osztással:** $\\square = a : b$ | $72 : \\square = 8 \\implies \\square = 72 : 8 = 9$ |`,
  },
  {
    type: 'tip',
    title: 'Használj apró próbaszámot, ha elbizonytalanodsz!',
    body: `Ha például a $63 - \\square = 25$ feladatnál nem vagy biztos benne, hogy összeadni vagy kivonni kell-e, írj fel fejben egy mini példát: $5 - \\square = 2$. Itt nyilván $\\square = 3$, amit az $5 - 2$ kivonás ad (nem az $5 + 2$!). Ugyanígy osztásnál: $10 : \\square = 2 \\implies \\square = 5 = 10 : 2$.`,
  },

  // ── 2. A műveletek kapcsolata (ÚJ) ──────────────────────────
  { type: 'section', title: 'A műveletek kapcsolata: miért fordul meg a művelet?' },
  {
    type: 'text',
    body: `Az összeadás és a kivonás **egymás ellentétei**: ami az egyik irányban hozzáadás, az a másik irányban elvétel. Ugyanígy a szorzás és az osztás. Ha három szám összetartozik, például $8$, $7$ és $15$, akkor belőlük **négy igaz egyenlőség** írható fel. Ezt a négyest **műveleti családnak** hívjuk.`,
  },
  {
    type: 'figure',
    figure: (
      <FactFamily
        top="15"
        left="8"
        right="7"
        sign="+  −"
        equations={['8 + 7 = 15', '7 + 8 = 15', '15 − 7 = 8', '15 − 8 = 7']}
        title="Összeadás és kivonás: egy család"
      />
    ),
    caption: 'A csúcsban az egész (az összeg), alul a két rész. Az egészből bármelyik részt elvéve a másik részt kapjuk.',
  },
  {
    type: 'figure',
    figure: (
      <FactFamily
        top="36"
        left="4"
        right="9"
        sign="·  :"
        equations={['4 · 9 = 36', '9 · 4 = 36', '36 : 4 = 9', '36 : 9 = 4']}
        title="Szorzás és osztás: egy család"
      />
    ),
    caption: 'A csúcsban a szorzat, alul a két tényező. A szorzatot bármelyik tényezővel elosztva a másik tényezőt kapjuk.',
  },
  {
    type: 'text',
    body: `**Miért fordul meg a művelet?** A nyitott mondat a műveleti család **egyik tagja**, amelyből egy szám hiányzik. A hiányzó számot a család egy **másik tagja** adja meg. Például $\\square + 7 = 15$ ugyanazt mondja, mint $15 - 7 = \\square$, vagyis $\\square = 8$. A $4 \\cdot \\square = 36$ pedig ugyanazt, mint $36 : 4 = \\square$, vagyis $\\square = 9$. Nem „trükköt” alkalmazunk, csak a család egy másik egyenlőségét olvassuk le.`,
  },
  {
    type: 'figure',
    figure: (
      <PartWholeBar
        whole="63"
        wholeNote="kisebbítendő"
        parts={[
          { label: '?', w: 38, note: 'elvett rész (kivonandó)' },
          { label: '25', w: 25, note: 'maradék (különbség)' },
        ]}
      />
    ),
    caption: 'A $63 - \\square = 25$ szalagon: az egész $63$, a maradék $25$, az elvett rész tehát $63 - 25 = 38$. Itt nem fordul meg a művelet!',
  },
  {
    type: 'rule',
    title: 'Mikor fordul meg a művelet, és mikor nem?',
    body: `- Ha a $\\square$ az **egészet** jelöli (összeg, kisebbítendő, szorzat, osztandó), akkor a **részekből** rakjuk össze: összeadunk vagy szorzunk. Például $\\square - 19 = 34 \\implies \\square = 34 + 19 = 53$, és $\\square : 6 = 8 \\implies \\square = 8 \\cdot 6 = 48$.
- Ha a $\\square$ egy **részt** jelöl (összeadandó, kivonandó, tényező, osztó), akkor az **egészből** vesszük el a másik részt: kivonunk vagy osztunk. Például $63 - \\square = 25 \\implies \\square = 63 - 25 = 38$, és $72 : \\square = 8 \\implies \\square = 72 : 8 = 9$.
- Röviden: **keresd meg, melyik szám az egész!** Ha a $\\square$ az egész, építünk; ha rész, bontunk.`,
  },

  // ── 2. Műveletek megfordítása és a kivonás–osztás csapda ────
  { type: 'section', title: 'Műveletek megfordítása és a kivonás–osztás csapda' },
  {
    type: 'text',
    body: `Amikor egy számra több műveletet is végrehajtunk egymás után (mint egy „számgépben”), a kiinduló számot **visszafelé haladva, az ellentétes műveletekkel** tudjuk visszaszerezni. Vigyázz: nemcsak a műveleteket fordítjuk meg ($+ \\leftrightarrow -$, $\\cdot \\leftrightarrow :$), hanem a **sorrendjüket is**! Az utolsó lépést bontjuk le először.`,
  },
  {
    type: 'figure',
    figure: (
      <InverseMachineChain
        startLabel="☐"
        forwardOps={['· 4', '− 5']}
        reverseOps={[': 4', '+ 5']}
        endValue="27"
        resultValue="8"
      />
    ),
    caption: 'A ☐ · 4 − 5 = 27 nyitott mondat visszafejtése: hátulról indulunk, előbb + 5 (27 + 5 = 32), majd : 4 (32 : 4 = 8).',
  },
  {
    type: 'rule',
    title: 'A visszafejtés aranyszabálya (hámozás)',
    body: `1. Nézd meg a **műveleti sorrendet**: melyik művelet történne meg **legutoljára**, ha ismernéd a $\\square$-et?
2. Kezdd a visszafejtést **ezzel az utolsó művelettel**!
   - Például a $3 \\cdot \\square + 7 = 31$ egyenlőségben először szoroznánk $3$-mal, majd hozzáadnánk $7$-et. Tehát először a $+7$-et vesszük le: $3 \\cdot \\square = 31 - 7 = 24$, innen $\\square = 24 : 3 = 8$.
   - Zárójeles esetben: $(\\square + 5) \\cdot 4 = 36$: itt a szorzás az utolsó! Tehát először $4$-gyel osztunk: $\\square + 5 = 36 : 4 = 9$, majd kivonunk $5$-öt: $\\square = 4$.
3. **Mindig ellenőrizz visszahelyettesítéssel:** írd vissza a kapott számot az eredeti nyitott mondatba, és számold ki elölről!`,
  },
  {
    type: 'text',
    body: `**Miért hátulról kezdjük?** Gondolj az öltözködésre: reggel előbb a zoknit húzod fel, aztán a cipőt. Este fordítva veszed le: előbb a cipőt, aztán a zoknit. A számgépben is az utolsó művelet van „legkívül”: amíg azt nem vettük le, a korábbiakhoz nem férünk hozzá. A $\\square \\cdot 4 - 5 = 27$ mondatban a $27$ közvetlenül a $-5$ után keletkezett, ezért előbb a $-5$-öt tesszük jóvá ($+5$), és csak utána a szorzást (osztás $4$-gyel).`,
  },
  {
    type: 'mistake',
    title: 'A kivonandó és az osztó megfordítása',
    wrong: `„A $42 - \\square = 19$ feladatban kivonás van, ezért megfordítom összeadásra: $\\square = 42 + 19 = 61$.”`,
    why: `A $42$-ből **vontunk el** egy számot, és $19$ maradt, tehát a kivonandó nem lehet nagyobb $42$-nél! Ugyanez a csapda a $48 : \\square = 6$ típusnál is ($\\square$ nem $48 \\cdot 6$).`,
    right: `Ha a kivonandó vagy az osztó hiányzik (a jel a $-$ vagy a $:$ **után** áll), akkor marad a kivonás / osztás: $\\square = 42 - 19 = 23$, illetve $\\square = 48 : 6 = 8$.`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `**Többlépcsős és negatív számos nyitott mondatok:** előfordul, hogy a visszafelé számolás során negatív szám vagy tört adódik közben, vagy zárójel előtti kivonás áll az egyenletben. Ilyenkor a **műveleti sorrend szerint legkülső** blokkot tekintsd egyetlen doboznak!
Például a $40 - 3 \\cdot \\square = 19$ esetben a $3 \\cdot \\square$ egyben a **kivonandó**:
$$
3 \\cdot \\square = 40 - 19 = 21 \\implies \\square = 21 : 3 = 7.
$$
Ha pedig negatív szám szerepel: $\\square + 12 = 5 \\implies \\square = 5 - 12 = -7$.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Törtrészes nyitott mondat:** a „része” szorzást jelent, ezért visszafelé osztunk vele, vagyis a reciprokával szorzunk. Például ha egy szám $\\frac{3}{4}$ részéből elveszünk $5$-öt, és $13$ marad:
$$
\\tfrac{3}{4} \\cdot \\square - 5 = 13 \\implies \\tfrac{3}{4} \\cdot \\square = 18 \\implies \\square = 18 \\cdot \\tfrac{4}{3} = 24.
$$
Ellenőrzés: $24$ negyede $6$, háromnegyede $18$, és $18 - 5 = 13$.`,
  },
  {
    type: 'mistake',
    title: 'Előjelhiba a negatív eredménynél',
    levels: FELSO,
    wrong: `„$\\square + 12 = 5$, ezért $\\square = 12 - 5 = 7$.”`,
    why: `A kivonás sorrendje nem cserélhető fel: $12 - 5$ és $5 - 12$ nem ugyanaz. Ellenőrzéskor kiderül a hiba: $7 + 12 = 19$, nem $5$. Ha egy számhoz $12$-t adva **kisebb** számot kapunk, a szám csak negatív lehet.`,
    right: `$\\square = 5 - 12 = -7$. Ellenőrzés: $-7 + 12 = 5$. ✓`,
  },

  // ── Mérleges rejtvények (ÚJ) ─────────────────────────────────
  { type: 'section', title: 'Mérleges rejtvények' },
  {
    type: 'text',
    body: `Az egyenlőségjel olyan, mint egy **egyensúlyban lévő mérleg**: a bal tányéron lévő dolgok együtt pontosan annyit nyomnak, mint a jobb tányéron lévők. A mérleges rejtvényekben az egyforma alakzatok egyforma tömegűek, a súlyokra rá van írva a tömegük (például dekagrammban).`,
  },
  {
    type: 'figure',
    figure: (
      <BalanceScale
        left={[{ kind: 'circle' }, { kind: 'circle' }, { kind: 'circle' }, { weight: '4' }]}
        right={[{ weight: '19' }]}
        title="Három egyforma golyó és egy 4-es súly = 19"
      />
    ),
    caption: 'Ez a mérleg a $\\bigcirc + \\bigcirc + \\bigcirc + 4 = 19$ képes egyenletet mutatja. Ha mindkét oldalról levesszük a $4$-et, $3$ golyó $15$-öt nyom, egy golyó tehát $5$-öt.',
  },
  {
    type: 'rule',
    title: 'A mérleg szabálya',
    body: `- A mérleg egyensúlyban marad, ha **mindkét** tányérról **ugyanannyit** veszünk le, vagy mindkettőre ugyanannyit teszünk.
- Egyensúlyban marad akkor is, ha mindkét tányér tartalmát **ugyanannyi egyenlő részre** osztjuk, és mindkét oldalon egy részt tartunk meg.
- **Cél:** az egyik tányéron csak **egyetlen** alakzat maradjon, a másikon csak súlyok. Akkor leolvasható az alakzat tömege.`,
  },
  {
    type: 'figure',
    figure: (
      <BalanceScale
        left={[
          { kind: 'circle', struck: true },
          { kind: 'circle', struck: true },
          { kind: 'circle' },
          { kind: 'circle' },
          { kind: 'circle' },
        ]}
        right={[{ kind: 'circle', struck: true }, { kind: 'circle', struck: true }, { weight: '12' }]}
        title="Alakzat mindkét tányéron"
      />
    ),
    caption: 'Bal oldalon $5$ golyó, jobb oldalon $2$ golyó és $12$. Mindkét oldalról levéve $2$-$2$ golyót: $3$ golyó $= 12$, tehát egy golyó $12 : 3 = 4$.',
  },
  {
    type: 'text',
    body: `**Miért szabad mindkét oldalról levenni?** Ha két dolog egyforma nehéz, és mindkettőből ugyanannyit elveszünk, a maradékok is egyforma nehezek lesznek. A mérleg nyelve ezért nem mozdul. Ugyanez a számokkal: ha $\\bigcirc + \\bigcirc + \\bigcirc + 4$ és $19$ ugyanaz a szám, akkor $4$-gyel kisebbek is ugyanazok. Ezt az elvet használja majd a betűs egyenletek megoldása is.`,
  },
  {
    type: 'mistake',
    title: 'Csak az egyik tányérról vesz le',
    wrong: `„A bal tányérról leveszem a $4$-es súlyt, így $\\bigcirc + \\bigcirc + \\bigcirc = 19$, tehát egy golyó $19 : 3$.”`,
    why: `Ha csak az egyik oldalról veszünk le, a mérleg kibillen, és már nem igaz az egyenlőség. A $19$ még a $4$-es súllyal együtt mért tömeg.`,
    right: `Mindkét oldalról levesszük a $4$-et: $\\bigcirc + \\bigcirc + \\bigcirc = 19 - 4 = 15$, így $\\bigcirc = 15 : 3 = 5$.`,
  },

  // ── 3. Számpiramisok és keresztrejtvény-táblák ──────────────
  { type: 'section', title: 'Számpiramisok és keresztrejtvény-táblák' },
  {
    type: 'text',
    body: `A **számpiramisban** és a **számkeresztrejtvény-táblában** egyszerre több hiányzó számot kell kitalálni. A siker titka: **ne az első kérdőjelnek ugorj neki**, hanem keresd meg azt a sort, oszlopot vagy piramis-hármast, ahol **csak egyetlen elem hiányzik**!`,
  },
  {
    type: 'figure',
    figure: (
      <NumberPyramid
        rows={[
          ['65'],
          ['29', '?'],
          ['?', '17', '?'],
        ]}
        ruleLabel="Minden tégla az alatta lévő két szám összege"
      />
    ),
    caption: 'Számpiramis: elölről a 65 − 29 = 36 adja a középső jobb téglát, majd 29 − 17 = 12 és 36 − 17 = 19.',
  },
  {
    type: 'figure',
    figure: (
      <CrossGridPuzzle
        grid={[
          ['14', '+', '?', '=', '23'],
          ['+', '', '·', '', '+'],
          ['?', '−', '4', '=', '2'],
          ['=', '', '=', '', '='],
          ['20', '', '?', '', '?'],
        ]}
        caption="Sorokban és oszlopokban is igaz egyenlőségek"
      />
    ),
    caption: 'Számkeresztrejtvény: az 1. sorból (14 + ? = 23 → 9) és a 2. sorból (? − 4 = 2 → 6) azonnal megkapjuk a középső elemeket.',
  },
  {
    type: 'rule',
    title: 'Stratégia piramishoz és keresztrejtvényhez',
    body: `1. **Keresd a „majdnem kész” hármast:** egy számpiramisban két alsó tégla és a fölöttük álló tégla alkot egy hármast. Amelyik hármasban 3 számból 2 ismert, ott azonnal számolható a 3. szám.
2. **Keresztrejtvény-táblában** haladj sorról oszlopra: amint egy sorban megtaláltál egy hiányzó számot, az már ismertté válik a rá merőleges oszlopban is!
3. **Különleges piramisok (ha az alsó középső tégla hiányzik):** ha egy 3 soros piramisban csak az alsó sor két szélén és a csúcson vannak számok (a középső alsó szám hiányzik), gondold végig, mennyivel növeli az alsó középső szám a csúcsot! Mivel a középső szám **mindkét** középső téglába beleszámít, a csúcsba **kétszer** kerül bele!`,
  },
  {
    type: 'figure',
    figure: (
      <NumberPyramid
        rows={[
          ['30'],
          ['6 + ?', '? + 10'],
          ['6', '?', '10'],
        ]}
        ruleLabel="A csúcs: 6 + ? + ? + 10, a középső szám kétszer szerepel"
      />
    ),
    caption: 'A csúcsban $6 + 10 = 16$ és még **kétszer** az alsó középső szám van. $30 - 16 = 14$, ennek a fele $7$. Ellenőrzés: $13 + 17 = 30$. ✓',
  },
  {
    type: 'text',
    body: `**Miért kétszer?** A csúcs a két középső tégla összege. A bal középső téglában ott van az alsó középső szám, és a jobb középső téglában is. Amikor a két középső téglát összeadjuk, ez a szám **két úton** jut fel a csúcsba, a szélső számok viszont csak egy-egy úton. Ezért kell a különbséget a végén **felezni**.`,
  },

  // ── 4. Alakzatok értéke: felvételi képes egyenletek ─────────
  { type: 'section', title: 'Alakzatok értéke: felvételi képes egyenletek' },
  {
    type: 'text',
    body: `Az **„alakzatok értéke”** feladatokban ugyanaz az alakzat mindig **ugyanazt a számot** jelenti, a különböző alakzatok pedig különböző számokat jelölhetnek. Ezek valójában képes formába bújtatott nyitott mondatok!`,
  },
  {
    type: 'figure',
    figure: (
      <ShapePuzzleCard
        rows={[
          { left: [{ kind: 'circle', opAfter: '+' }, { kind: 'circle' }], right: '16' },
          { left: [{ kind: 'circle', opAfter: '+' }, { kind: 'triangle' }], right: '23' },
          { left: [{ kind: 'triangle', opAfter: '·' }, { kind: 'square' }], right: '45' },
          { left: [{ kind: 'square' }], right: '?' },
        ]}
        title="Melyik számot rejti a zöld négyzet?"
      />
    ),
    caption: 'Láncolt alakzat-egyenletek: sorban, az egyforma alakzatokkal induló sortól haladunk lefelé.',
  },
  {
    type: 'rule',
    title: 'Az alakzatrejtvény megoldási menete',
    body: `1. **Keresd a „tiszta” sort:** indulj abból a sorból, amelyikben **csak egyféle** alakzat szerepel! Például a fenti ábrán az 1. sorban két kék kör van: $\\bigcirc + \\bigcirc = 16$, vagyis $2 \\cdot \\bigcirc = 16 \\implies \\bigcirc = 8$.
2. **Írd fölé vagy mellé a számot, és helyettesíts be a következő sorba!**
   - A 2. sor: $8 + \\triangle = 23 \\implies \\triangle = 23 - 8 = 15$.
   - A 3. sor: $15 \\cdot \\square = 45 \\implies \\square = 45 : 15 = 3$.
3. **Olvasd le, pontosan mit kérdeznek a végén!** Sokszor nem egyetlen alakzatot kérnek, hanem például a $\\triangle + \\square$ összegét. Mindig ellenőrizd a kérdést!`,
  },
  {
    type: 'text',
    body: `**Miért szabad behelyettesíteni?** Mert egy alakzat a rejtvény **minden** sorában ugyanazt a számot jelenti. Ha az első sorból kiderült, hogy a kör $8$, akkor a második sorban álló kör is $8$: a kört kicserélhetjük a $8$-ra, és az egyenlőség igaz marad. Így minden lépésben eggyel kevesebb ismeretlen marad.`,
  },
  {
    type: 'mistake',
    title: 'A többször szereplő alakzatot csak egyszer számolja',
    levels: NEGYEDIK,
    wrong: `„$\\bigcirc + \\bigcirc + \\triangle = 20$ és $\\bigcirc = 6$, ezért $6 + \\triangle = 20$, tehát $\\triangle = 14$.”`,
    why: `A sorban **két** kör van, mindkettő $6$-ot ér. Ha csak az egyiket írjuk be, a másikról megfeledkezünk. Ellenőrzéskor kiderül: $6 + 6 + 14 = 26$, nem $20$.`,
    right: `$6 + 6 + \\triangle = 20$, vagyis $12 + \\triangle = 20$, így $\\triangle = 8$. Ellenőrzés: $6 + 6 + 8 = 20$. ✓`,
  },

  // ── 5. Többismeretlenes alakzatrendszerek és különbségmódszer ──
  {
    type: 'section',
    title: 'Többismeretlenes alakzatrendszerek és különbségmódszer',
  },
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `Nehezebb rejtvényekben **nincs** olyan sor, amelyben csak egyféle alakzat áll. Ilyenkor tegyél egymás alá két sort, és nézd meg, **mi van az egyikben, ami a másikban nincs**. Ami közös, az ugyanannyit ér, ezért a két összeg különbségét csak a „többlet” okozhatja.`,
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: (
      <ShapePuzzleCard
        rows={[
          { left: [{ kind: 'circle', opAfter: '+' }, { kind: 'circle', opAfter: '+' }, { kind: 'triangle' }], right: '22' },
          { left: [{ kind: 'circle', opAfter: '+' }, { kind: 'triangle' }], right: '15' },
          { left: [{ kind: 'circle' }], right: '?' },
        ]}
        title="Mi van a felső sorban, ami az alsóban nincs?"
      />
    ),
    caption: 'Mindkét sorban van egy kör és egy háromszög. A felső sorban ezen felül még egy kör van, és az összeg $22 - 15 = 7$-tel nagyobb: a kör $7$. Ezután $7 + \\triangle = 15$, a háromszög $8$.',
  },
  {
    type: 'rule',
    title: 'Összehasonlítás és csere képekkel',
    levels: NEGYEDIK,
    body: `- **Összehasonlítás:** ha az egyik sor ugyanaz, mint a másik, csak még valami van benne, akkor az a „valami” a két összeg **különbségét** éri.
- **Csere:** ha egy sorban megtalálod egy másik sor **teljes bal oldalát**, cseréld ki az ottani számra. Például ha $\\bigcirc + \\triangle = 15$, akkor a $\\bigcirc + \\triangle + \\triangle = 23$ sorban a $\\bigcirc + \\triangle$ helyére $15$ írható: $15 + \\triangle = 23$, így $\\triangle = 8$.
- A végén minden talált számot írj vissza **minden** sorba!`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `A 6. és 8. osztályos feladatokban gyakran **nincs** olyan sor, amelyikben csak egyféle alakzat áll! Ilyenkor két sort **összehasonlítunk**: megnézzük, **miben különbözik** a két sor bal oldala, és mennyivel változott meg a jobb oldali összeg.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <ShapePuzzleCard
        rows={[
          { left: [{ kind: 'triangle', opAfter: '+' }, { kind: 'triangle', opAfter: '+' }, { kind: 'square' }], right: '26' },
          { left: [{ kind: 'triangle', opAfter: '+' }, { kind: 'square' }], right: '17' },
          { left: [{ kind: 'triangle' }], right: '?' },
        ]}
        title="Hasonlítsd össze az első két sort!"
      />
    ),
    caption: 'Különbségmódszer: a felső sorban pontosan eggyel több lila háromszög van, az összeg pedig 26 − 17 = 9-cel nagyobb, tehát a háromszög 9.',
  },
  {
    type: 'rule',
    title: 'Két alakzat, két sor: két biztos módszer',
    levels: FELSO,
    body: `- **1. Különbségmódszer (összehasonlítás):** ha két egyenletben ugyanaz az alakzatrész szerepel (pl. mindkettőben van $\\triangle + \\square$), vond ki a kisebb sort a nagyobból!
  - Példa: $(\\triangle + \\triangle + \\square) - (\\triangle + \\square) = 26 - 17 \\implies \\triangle = 9$. Ezután $\\square = 17 - 9 = 8$.
- **2. Behelyettesítés (csoportcsere):** ha az egyik sor megadja egy csoport értékét (pl. $\\bigcirc + \\triangle = 15$), és a másik sorban ez a csoport szerepel ($\\bigcirc + \\triangle + \\triangle = 22$), cseréld ki a $(\\bigcirc + \\triangle)$ részt a $15$-re: $15 + \\triangle = 22 \\implies \\triangle = 7$.
- **3. Átmenet a betűs jelölésbe:** ha az alakzatok helyére betűket írunk ($\\triangle = x$, $\\square = y$), már valódi **egyenletrendszert** írtunk fel! Például: $2x + y = 26$ és $x + y = 17$.`,
  },
  {
    type: 'text',
    body: `**Miért működik az összehasonlítás?** Képzeld el a két sort két kosárként. Ha az egyik kosárban ugyanaz van, mint a másikban, és **még** egy háromszög, akkor az árkülönbséget csak ez az egy háromszög okozhatja, hiszen a közös rész mindkét kosárban ugyanannyit ér. Ez ugyanaz, mint a mérlegnél: mindkét oldalról levesszük a közös részt, és ami marad, az egyensúlyban van.`,
  },

  // ── Az alakzattól a betűs egyenletig (ÚJ, 6. és 8. o.) ───────
  {
    type: 'section',
    title: 'Az alakzattól a betűs egyenletig',
    levels: FELSO,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `Ha az alakzat helyére betűt írunk, a képes rejtvényből **egyenlet** lesz, a mérleg szabályaiból pedig az **egyenletrendezés** szabályai. A $\\bigcirc$ helyett írjunk $x$-et:
- „mindkét tányérról leveszünk $6$-ot” $\\;\\to\\;$ az egyenlet mindkét oldalából kivonunk $6$-ot;
- „mindkét tányérról leveszünk egy golyót” $\\;\\to\\;$ mindkét oldalból kivonunk $x$-et;
- „mindkét tányér tartalmát elosztjuk $3$ egyenlő részre” $\\;\\to\\;$ mindkét oldalt elosztjuk $3$-mal.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <BalanceScale
        left={[
          { kind: 'circle', struck: true },
          { kind: 'circle' },
          { kind: 'circle' },
          { kind: 'circle' },
          { weight: '6', struck: true },
        ]}
        right={[{ kind: 'circle', struck: true }, { weight: '27' }]}
        title="4x + 6 = x + 27"
      />
    ),
    caption: 'Mindkét oldalról levéve egy golyót ($x$-et) és a $6$-ot: $3x = 21$, tehát $x = 7$. Ellenőrzés: $4 \\cdot 7 + 6 = 34$ és $7 + 27 = 34$. ✓',
  },
  {
    type: 'rule',
    title: 'Fordítás: nyitott mondat → egyenlet',
    levels: FELSO,
    body: `- $\\square$, $\\bigcirc$, $\\triangle$ $\\;\\to\\;$ $x$, $y$, $z$ (azonos alakzat = azonos betű).
- $\\bigcirc + \\bigcirc + \\bigcirc$ $\\;\\to\\;$ $3x$, a $3 \\cdot (\\square + 2)$ pedig $3(x + 2)$.
- Visszafejtés lépésenként $\\;\\to\\;$ **mérlegelv**: minden lépésben mindkét oldalon ugyanazt a műveletet végezzük.
- Ha az ismeretlen **mindkét oldalon** szerepel, a visszafejtés már nem elég: előbb a mérlegelvvel egy oldalra gyűjtjük. Ezt a 4.4 Elsőfokú egyenletek altéma részletezi.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Miért ugyanaz a kettő?** A visszafejtés és a mérlegelv ugyanazt csinálja, csak másképp leírva. A $3x + 7 = 31$ visszafejtésekor „előbb levesszük a $7$-et”: ez a mérlegen azt jelenti, hogy mindkét oldalból kivonunk $7$-et ($3x = 24$). A „majd $3$-mal osztunk” pedig azt, hogy mindkét oldalt elosztjuk $3$-mal ($x = 8$). A mérlegelv előnye, hogy akkor is működik, amikor az ismeretlen mindkét oldalon ott van, például $4x + 6 = x + 27$.`,
  },

  // ── Ellenőrzés és becslés (ÚJ) ───────────────────────────────
  { type: 'section', title: 'Ellenőrzés és becslés: jó-e a megoldás?' },
  {
    type: 'text',
    body: `A hiányzó szám feladatoknál a legtöbb pontot nem a nehéz számolás, hanem egy **elhamarkodott irány** viszi el (összeadás kivonás helyett). Ezt két egyszerű fogással ki lehet szűrni: **előre becsülünk**, és **utólag visszahelyettesítünk**.`,
  },
  {
    type: 'figure',
    figure: <NumberLineJump min={15} max={45} tickStep={1} labelStep={5} from={42} to={19} jumpLabel="− ☐" />,
    caption: 'A $42 - \\square = 19$ a számegyenesen: $42$-ből visszafelé ugrunk $19$-ig. Az ugrás hossza a $\\square$, ez biztosan **kisebb** $42$-nél: $42 - 19 = 23$.',
  },
  {
    type: 'rule',
    title: 'Gyors becslő kérdések',
    body: `- **Összeadás:** az összeg a legnagyobb, a $\\square$ **kisebb** az összegnél ($\\square + 28 = 73$: a $\\square$ kisebb $73$-nál).
- **Kivonás:** a kisebbítendő a legnagyobb. Ha a $\\square$ a kisebbítendő, akkor **nagyobb** a másik két számnál; ha a kivonandó, akkor **kisebb** a kisebbítendőnél.
- **Szorzás és osztás** (pozitív egész számoknál): a szorzat, illetve az osztandó a legnagyobb. Ha az osztót keressük ($96 : \\square = 8$), az eredmény **kisebb** $96$-nál.
- **Visszahelyettesítés:** a kapott számot írd vissza az **eredeti** mondatba, és számolj elölről. Ha igaz egyenlőséget kapsz, a megoldás biztosan jó.`,
  },
  {
    type: 'text',
    body: `**Miért elég a visszahelyettesítés?** A nyitott mondat megoldása éppen az a szám, amellyel az egyenlőség **igaz**. Ha a kapott szám beírva igaz egyenlőséget ad, akkor az definíció szerint megoldás, akárhogyan jutottunk is hozzá (akár próbálgatással). Ha hamisat, akkor valahol hibáztunk, és még van időd javítani.`,
  },
  {
    type: 'tip',
    title: 'Ellenőrzés alakzatrejtvénynél',
    body: `Írd az alakzatok fölé a talált számokat, és számold ki **minden** sort, azt is, amelyiket a megoldáshoz nem használtad. Ha egy sor nem jön ki, rossz a megoldás, akkor is, ha a többi stimmel.`,
  },

  // ── Összefoglaló ─────────────────────────────────────────────
  {
    type: 'summary',
    levels: NEGYEDIK,
    items: [
      `**Nyitott mondat:** a jel ($\\square, ?, \\triangle$) helyére keresett szám az, amelyik **igazzá** teszi az egyenlőséget.`,
      `**Műveleti család:** $8 + 7 = 15$, $15 - 7 = 8$, $15 - 8 = 7$ összetartoznak. Ha a $\\square$ az egész, építünk (összeadunk, szorzunk); ha egy rész, bontunk (kivonunk, osztunk).`,
      `**Kivonás és osztás csapdája:** ha a $\\square$ a $-$ vagy a $:$ **után** áll ($42 - \\square = 19$ vagy $48 : \\square = 6$), akkor marad a kivonás ($\\square = 42 - 19$), illetve az osztás ($\\square = 48 : 6$).`,
      `**Többlépéses visszafejtés:** a műveleti sorrendben **utolsóként** elvégzett műveletet fordítjuk meg **először** (előbb a cipő, aztán a zokni).`,
      `**Mérleg:** mindkét tányérról ugyanannyit veszünk le, amíg az egyik oldalon csak egyféle alakzat marad.`,
      `**Számpiramis és keresztrejtvény:** mindig abból a hármasból, sorból vagy oszlopból indulj, ahol már csak **1 elem** hiányzik! A hiányzó alsó középső szám kétszer jut a csúcsba.`,
      `**Alakzatok értéke:** kezdd az egyféle alakzatot tartalmazó sorral; ha nincs ilyen, hasonlíts össze két sort. A végén minden sort ellenőrizz, és olvasd el, mit kérdeznek!`,
    ],
  },
  {
    type: 'summary',
    levels: HATODIK,
    items: [
      `**Az egész és a részek:** ha a $\\square$ az egész (összeg, kisebbítendő, szorzat, osztandó), összeadunk vagy szorzunk; ha rész, kivonunk vagy osztunk.`,
      `**Visszafejtés:** a **legkülső** (utolsó) művelettel kezdjük; a $40 - 3 \\cdot \\square$ típusban a $3 \\cdot \\square$ egyben a kivonandó.`,
      `**Negatív eredmény:** ha egy számhoz pozitívat adva kisebbet kapunk, a szám negatív: $\\square + 12 = 5 \\implies \\square = -7$.`,
      `**Mérlegelv:** mindkét oldalon ugyanazt a műveletet végezzük; így az ismeretlen akkor is kiszámolható, ha mindkét oldalon szerepel.`,
      `**Alakzatrendszerek:** különbségmódszer (két sor összehasonlítása) vagy csoportcsere (egy ismert összeg beírása).`,
      `**Ellenőrzés:** minden talált értéket írj vissza **minden** sorba, illetve az eredeti nyitott mondatba.`,
    ],
  },
  {
    type: 'summary',
    levels: NYOLCADIK,
    items: [
      `**Nyitott mondat visszafejtése:** a műveleti sorrendben **legkésőbbi** (legkülső) művelet megfordításával haladunk befelé; vigyázz a kivonandó ($a - \\square = b$) és az osztó ($a : \\square = b$) szerepére!`,
      `**Törtrész:** a „$\\frac{3}{4}$ része” szorzás, visszafelé a reciprokkal szorzunk: $\\frac{3}{4} \\cdot \\square = 18 \\implies \\square = 24$.`,
      `**Alakzatok és különbségmódszer:** ha nincs egyismeretlenes sor, hasonlíts össze két sort, adj össze több sort, vagy cserélj ki egy közös alakzatcsoportot a megadott értékére.`,
      `**Számpiramis:** a hiányzó alsó középső elem kétszer jut a csúcsba; előjeles számokkal is ugyanígy működik.`,
      `**Híd az egyenletekhez:** az alakzat betű ($\\bigcirc \\to x$), a mérleg szabálya az egyenletrendezés: mindkét oldalon ugyanazt a műveletet végezzük. A végén **visszahelyettesítéssel** ellenőrzünk.`,
    ],
  },

  // ── Gyors önellenőrzés ───────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Melyik számot rejti a $\\square$, ha $74 - \\square = 29$?`,
        options: ['$103$', '$45$', '$55$'],
        correct: 1,
        feedback: `A kivonandót keressük ($74$-ből mennyit vegyünk el, hogy $29$ maradjon): $\\square = 74 - 29 = 45$. Ellenőrzés: $74 - 45 = 29$.`,
      },
      {
        question: `Melyik számot rejti a $\\square$, ha $84 : \\square = 7$?`,
        options: ['$12$', '$588$', '$14$'],
        correct: 0,
        feedback: `Az osztót keressük, ezért osztunk: $\\square = 84 : 7 = 12$. Ellenőrzés: $84 : 12 = 7$.`,
      },
      {
        question: `Ha $\\bigcirc + \\bigcirc + \\bigcirc = 27$ és $\\bigcirc + \\triangle = 20$, akkor mennyi a $\\triangle$?`,
        levels: NEGYEDIK,
        options: ['$9$', '$11$', '$13$'],
        correct: 1,
        feedback: `Az első sorból $3 \\cdot \\bigcirc = 27 \\implies \\bigcirc = 9$. A második sorból $9 + \\triangle = 20 \\implies \\triangle = 11$.`,
      },
      {
        question: `Gondoltam egy számra, megszoroztam $3$-mal, majd kivontam belőle $7$-et, és $20$-at kaptam. Melyik számra gondoltam?`,
        levels: NEGYEDIK,
        options: ['$9$', '$27$', '$4$'],
        correct: 0,
        feedback: `Visszafelé: először $+7$ ($20 + 7 = 27$), majd $: 3$ ($27 : 3 = 9$). Ellenőrzés: $9 \\cdot 3 - 7 = 27 - 7 = 20$.`,
      },
      {
        question: `Ha $\\triangle + \\triangle + \\square = 31$ és $\\triangle + \\square = 19$, mennyi a $\\triangle$ értéke?`,
        levels: FELSO,
        options: ['$7$', '$12$', '$6$'],
        correct: 1,
        feedback: `A két sor különbsége pontosan egy $\\triangle$: $\\triangle = 31 - 19 = 12$. (Innen $\\square = 19 - 12 = 7$.)`,
      },
      {
        question: `Melyik számot rejti a $\\square$, ha $50 - 4 \\cdot \\square = 18$?`,
        levels: FELSO,
        options: ['$8$', '$17$', '$12$'],
        correct: 0,
        feedback: `A $4 \\cdot \\square$ a kivonandó: $4 \\cdot \\square = 50 - 18 = 32 \\implies \\square = 32 : 4 = 8$. Ellenőrzés: $50 - 4 \\cdot 8 = 50 - 32 = 18$.`,
      },
      {
        question: `Egy mérleg egyik tányérján $4$ egyforma golyó és egy $5$ dkg-os súly van, a másikon egy $29$ dkg-os súly. A mérleg egyensúlyban van. Hány dkg egy golyó?`,
        options: ['$6$ dkg', '$8{,}5$ dkg', '$7$ dkg'],
        correct: 0,
        feedback: `Mindkét tányérról levesszük az $5$ dkg-ot: $4$ golyó $29 - 5 = 24$ dkg, egy golyó $24 : 4 = 6$ dkg. Ellenőrzés: $4 \\cdot 6 + 5 = 29$. ✓`,
      },
      {
        question: `Melyik egyenlőség tartozik **ugyanabba a műveleti családba**, mint a $6 \\cdot 7 = 42$?`,
        levels: NEGYEDIK,
        options: ['$42 : 6 = 7$', '$42 - 6 = 36$', '$6 + 7 = 13$'],
        correct: 0,
        feedback: `A család tagjai ugyanazzal a három számmal és a szorzás–osztás párral írhatók fel: $7 \\cdot 6 = 42$, $42 : 6 = 7$, $42 : 7 = 6$.`,
      },
      {
        question: `Melyik számot rejti a $\\square$, ha $\\frac{2}{5} \\cdot \\square + 4 = 18$?`,
        levels: NYOLCADIK,
        options: ['$35$', '$5{,}6$', '$55$'],
        correct: 0,
        feedback: `Előbb $-4$: $\\frac{2}{5} \\cdot \\square = 14$, majd szorzás $\\frac{5}{2}$-del: $\\square = 14 \\cdot \\frac{5}{2} = 35$. Ellenőrzés: $35$ ötöde $7$, két ötöde $14$, és $14 + 4 = 18$. ✓`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Nézd meg a kidolgozott mintapéldákat, a tipikus felvételi buktatókat és a pontozott vizsgafeladatokat!`,
  },
];
