import type { ExamType, LessonBlock } from '../../../types';
import {
  CrossGridPuzzle,
  InverseMachineChain,
  NumberPyramid,
  ShapePuzzleCard,
} from './figures';

const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];

/**
 * 4.1 Hiányzó szám, nyitott mondatok, alakzatok értéke – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const hianyzoSzamTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `A 4. osztályosok felvételijén szinte minden évben szerepel **hiányzó számos**, **számpiramisos**, **keresztrejtvényes** vagy **„alakzatok értéke”** feladat — például rögtön a 2. feladatként! Ezeknél még nincs szükség bonyolult betűs egyenletekre: a műveletek jelentését, a **visszafelé gondolkodást** és a **visszahelyettesítéses ellenőrzést** használjuk.`,
  },
  {
    type: 'text',
    levels: HATODIK,
    body: `A 6. osztályosok felvételijén a hiányzó számos feladatok már **több lépésesek**, gyakran két vagy három ismeretlen **alakzatot** kell meghatározni belőlük, vagy összetett **műveleti sorrendes** nyitott mondatot kell visszafejteni. Ez a témakör a közvetlen híd az aritmetika és az igazi **egyenletmegoldás** között.`,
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
   - Zárójeles esetben: $(\\square + 5) \\cdot 4 = 36$ — itt a szorzás az utolsó! Tehát először $4$-gyel osztunk: $\\square + 5 = 36 : 4 = 9$, majd kivonunk $5$-öt: $\\square = 4$.
3. **Mindig ellenőrizz visszahelyettesítéssel:** írd vissza a kapott számot az eredeti nyitott mondatba, és számold ki elölről!`,
  },
  {
    type: 'mistake',
    title: 'A kivonandó és az osztó megfordítása',
    wrong: `„A $42 - \\square = 19$ feladatban kivonás van, ezért megfordítom összeadásra: $\\square = 42 + 19 = 61$.”`,
    why: `A $42$-ből **vontunk el** egy számot, és $19$ maradt — a kivonandó nem lehet nagyobb $42$-nél! Ugyanez a csapda a $48 : \\square = 6$ típusnál is ($\\square$ nem $48 \\cdot 6$).`,
    right: `Ha a kivonandó vagy az osztó hiányzik (a jel a $-$ vagy a $:$ **után** áll), akkor marad a kivonás / osztás: $\\square = 42 - 19 = 23$, illetve $\\square = 48 : 6 = 8$.`,
  },
  {
    type: 'text',
    levels: HATODIK,
    body: `**Többlépcsős és negatív számos nyitott mondatok (6. osztály):** előfordul, hogy a visszafelé számolás során negatív szám vagy tört adódik közben, vagy zárójel előtti kivonás áll az egyenletben. Ilyenkor a **műveleti sorrend szerint legkülső** blokkot tekintsd egyetlen doboznak!
Például a $40 - 3 \\cdot \\square = 19$ esetben a $3 \\cdot \\square$ egyben a **kivonandó**:
$$
3 \\cdot \\square = 40 - 19 = 21 \\implies \\square = 21 : 3 = 7.
$$
Ha pedig negatív szám szerepel: $\\square + 12 = 5 \\implies \\square = 5 - 12 = -7$.`,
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
3. **Különleges piramisok (ha két szomszédos is hiányzik):** ha egy 3 soros piramis két szélén és a csúcsán vannak csak számok (a középső alsó szám hiányzik), gondold végig, mennyivel növeli az alsó középső szám a csúcsot! Mivel a középső szám **mindkét** középső téglába beleszámít, a csúcsba **kétszer** kerül bele!`,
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
3. **Olvasd le, pontosan mit kérdeznek a végén!** Sokszor nem egyetlen alakzatot kérnek, hanem például a $\\triangle + \\square$ összegét — mindig ellenőrizd a kérdést!`,
  },

  // ── 5. Többismeretlenes alakzatrendszerek és különbségmódszer (6. osztály) ──
  {
    type: 'section',
    title: 'Többismeretlenes alakzatrendszerek és különbségmódszer',
    levels: HATODIK,
  },
  {
    type: 'text',
    levels: HATODIK,
    body: `A 6. osztályos feladatokban gyakran **nincs** olyan sor, amelyikben csak egyféle alakzat áll! Ilyenkor két sort **összehasonlítunk**: megnézzük, **miben különbözik** a két sor bal oldala, és mennyivel változott meg a jobb oldali összeg.`,
  },
  {
    type: 'figure',
    levels: HATODIK,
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
    caption: 'Különbségmódszer: a felső sorban pontosan eggyel több lila háromszög van, az összeg pedig 26 − 17 = 9-cel nagyobb → ▲ = 9.',
  },
  {
    type: 'rule',
    title: 'Két alakzat, két sor: két biztos módszer',
    levels: HATODIK,
    body: `- **1. Különbségmódszer (összehasonlítás):** ha két egyenletben ugyanaz az alakzatrész szerepel (pl. mindkettőben van $\\triangle + \\square$), vond ki a kisebb sort a nagyobból!
  - Példa: $(\\triangle + \\triangle + \\square) - (\\triangle + \\square) = 26 - 17 \\implies \\triangle = 9$. Ezután $\\square = 17 - 9 = 8$.
- **2. Behelyettesítés (csoportcsere):** ha az egyik sor megadja egy csoport értékét (pl. $\\bigcirc + \\triangle = 15$), és a másik sorban ez a csoport szerepel ($\\bigcirc + \\triangle + \\triangle = 22$), cseréld ki a $(\\bigcirc + \\triangle)$ részt a $15$-re: $15 + \\triangle = 22 \\implies \\triangle = 7$.
- **3. Átmenet a betűs jelölésbe:** ha az alakzatok helyére betűket írunk ($\\triangle = x$, $\\square = y$), már valódi **egyenletrendszert** írtunk fel! Például: $2x + y = 26$ és $x + y = 17$.`,
  },

  // ── Összefoglaló ─────────────────────────────────────────────
  {
    type: 'summary',
    levels: NEGYEDIK,
    items: [
      `**Nyitott mondat:** a jel ($\\square, ?, \\triangle$) helyére keresett szám az, amelyik **igazzá** teszi az egyenlőséget.`,
      `**Kivonás és osztás csapdája:** ha a $\\square$ a $-$ vagy a $:$ **után** áll ($42 - \\square = 19$ vagy $48 : \\square = 6$), akkor marad a kivonás ($\\square = 42 - 19$), illetve az osztás ($\\square = 48 : 6$).`,
      `**Többlépéses visszafejtés:** a műveleti sorrendben **utolsóként** elvégzett műveletet fordítjuk meg **először**.`,
      `**Számpiramis és keresztrejtvény:** mindig abból a hármasból, sorból vagy oszlopból indulj, ahol már csak **1 elem** hiányzik!`,
      `**Alakzatok értéke:** kezdd az egyféle alakzatot tartalmazó sorral, írd fölé az értéket, és lépésenként helyettesíts be a következő sorba!`,
    ],
  },
  {
    type: 'summary',
    levels: HATODIK,
    items: [
      `**Nyitott mondat visszafejtése:** a műveleti sorrendben **legkésőbbi** (legkülső) művelet megfordításával haladunk befelé; vigyázz a kivonandó ($a - \\square = b$) és az osztó ($a : \\square = b$) szerepére!`,
      `**Alakzatok és különbségmódszer:** ha nincs egyismeretlenes sor, hasonlíts össze két sort, vagy cserélj ki egy közös alakzatcsoportot a megadott értékére.`,
      `**Számpiramis és keresztrejtvény:** a kétszer beleszámító középső elem és az előjeles/törtrészes értékek is ugyanazon az elven működnek.`,
      `**Híd az egyenletekhez:** minden alakzat ($\\triangle, \\square$) megfelel egy betűnek ($x, y$), a végén pedig **visszahelyettesítéssel** ellenőrizzük minden egyenlet teljesülését.`,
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
        levels: HATODIK,
        options: ['$7$', '$12$', '$6$'],
        correct: 1,
        feedback: `A két sor különbsége pontosan egy $\\triangle$: $\\triangle = 31 - 19 = 12$. (Innen $\\square = 19 - 12 = 7$.)`,
      },
      {
        question: `Melyik számot rejti a $\\square$, ha $50 - 4 \\cdot \\square = 18$?`,
        levels: HATODIK,
        options: ['$8$', '$17$', '$12$'],
        correct: 0,
        feedback: `A $4 \\cdot \\square$ a kivonandó: $4 \\cdot \\square = 50 - 18 = 32 \\implies \\square = 32 : 4 = 8$. Ellenőrzés: $50 - 4 \\cdot 8 = 50 - 32 = 18$.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Nézd meg a kidolgozott mintapéldákat, a tipikus felvételi buktatókat és a pontozott vizsgafeladatokat!`,
  },
];
