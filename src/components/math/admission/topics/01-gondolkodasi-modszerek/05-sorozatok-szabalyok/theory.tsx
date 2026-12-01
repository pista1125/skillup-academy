import type { ExamType, LessonBlock } from '../../../types';
import {
  DotPattern,
  IoMachine,
  JumpSequence,
  MatchFigures,
  PeriodPattern,
  RuleTable,
  SequencePoints,
  TriangleDoubling,
} from './figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

const SUMMARY_FELSO = [
  `A szabályt a **lépésekből** olvasd ki: különbség, hányados, váltakozó vagy egyre nagyobb lépés. Mindig ellenőrizd **minden** megadott tagon.`,
  `Alakzatsorozatnál nézd a **rajzot**: mi kerül hozzá az új ábrához? Ebből látszik, *miért* annyi a növekmény.`,
  `**Ismétlődő minta:** a sorszámot oszd el a csoport hosszával; a **maradék** mutatja a helyet a csoportban (0 maradék = a csoport utolsó eleme).`,
  `**Távoli tag** állandó lépésnél: első tag + (sorszám − 1) · lépés. Az 1. tagtól a 20.-ig **19** lépés van.`,
];

/**
 * 1.5 Sorozatok, szabályok – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const sorozatokTheory: LessonBlock[] = [
  {
    type: 'text',
    body: `„Folytasd a sorozatot!”, „Mi lesz a 20. ábrán?”, „Mit csinál a gép?” Ezek a feladatok mind ugyanazt kérik: vedd észre a **szabályt**, amely szerint valami ismétlődik vagy növekszik, és használd. Ebben a leckében megtanulod, hogyan találhatod meg a szabályt, hogyan mondhatod ki pontosan, és hogyan számolhatsz vele úgy, hogy ne kelljen mindent végigírni.`,
  },

  // ── 1. Mi a sorozat? ───────────────────────────────────────
  { type: 'section', title: 'Mi a sorozat?' },
  {
    type: 'definition',
    term: 'Sorozat, tag, sorszám',
    body: `A **sorozat** számok (vagy ábrák, színek) **meghatározott sorrendben**. Mindegyiknek megvan a maga helye.
- Az egyes elemek a sorozat **tagjai**.
- Hogy egy tag hányadik helyen áll, azt a **sorszáma** mutatja: 1. tag, 2. tag, 3. tag…`,
  },
  {
    type: 'figure',
    figure: <JumpSequence terms={[2, 5, 8, 11, 14]} jumps={['+3', '+3', '+3', '+3']} ellipsis showIndex />,
    caption: 'A dobozokban a tagok, alattuk a sorszámok, fölöttük a lépés két szomszédos tag között.',
  },
  {
    type: 'text',
    body: `Két dolgot kell mindig szétválasztani: **hányadik** a tag (sorszám), és **mekkora** a tag (érték). *Szemléltetés:* a fenti sorozat 3. tagja a **8**, a 11 pedig a **4.** tag.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A tagokat betűvel és alsó indexszel is jelölhetjük: $a_1$ az első tag, $a_2$ a második, általában $a_n$ az **$n$-edik** tag. A fenti sorozatban $a_1 = 2$, $a_3 = 8$, $a_5 = 14$.`,
  },
  {
    type: 'mistake',
    title: 'A sorszám és a tag összekeverése',
    wrong: `„A 2, 5, 8, 11, … sorozat 4. tagja 4.”`,
    why: `A 4 csak azt mondja meg, **hányadik** helyről beszélünk. A tag az a szám, amely ezen a helyen **áll**.`,
    right: `A 4. helyen a **11** áll, tehát a 4. tag 11.`,
  },

  // ── 2. Lépések a tagok között ──────────────────────────────
  { type: 'section', title: 'Lépések a tagok között' },
  {
    type: 'text',
    body: `A szabályt úgy találod meg, hogy megnézed: **hogyan jutsz el egyik tagtól a következőig?** Ehhez érdemes a lépéseket ívekkel a tagok fölé írni. Így a szabály szinte „kiírja magát”.`,
  },
  {
    type: 'rule',
    title: 'Így keresd a szabályt',
    body: `1. Számold ki, **mennyivel** nő vagy csökken a sorozat lépésről lépésre (különbség).
2. Ha a különbség nem mindig ugyanannyi, nézd meg, **hányszorosára** változik (szorzás, osztás).
3. Ha az sem állandó, figyeld meg a **lépéseket magukat**: váltakoznak? egyre nagyobbak?
4. **Ellenőrizd** a szabályt az összes megadott tagon, ne csak az első kettőn!`,
  },
  {
    type: 'text',
    body: `A leggyakoribb szabálytípusok:

| Típus | Szemléltetés | Lépés |
|---|---|---|
| mindig ugyanannyit adunk hozzá | 3, 7, 11, 15, … | +4 |
| mindig ugyanannyit veszünk el | 50, 44, 38, 32, … | −6 |
| mindig ugyanannyival szorzunk | 2, 6, 18, 54, … | ·3 |
| mindig ugyanannyival osztunk | 96, 48, 24, 12, … | :2 |
| váltakozó lépések | 1, 4, 3, 6, 5, … | +3, −1, +3, −1, … |
| egyre nagyobb lépések | 1, 2, 4, 7, 11, … | +1, +2, +3, +4, … |`,
  },
  {
    type: 'figure',
    figure: <JumpSequence terms={[1, 4, 3, 6, 5, 8]} jumps={['+3', '−1', '+3', '−1', '+3']} ellipsis />,
    caption: 'Váltakozó lépések: felváltva +3 és −1. A tagok közben „fel-le” mozognak, de lassan nőnek.',
  },
  {
    type: 'figure',
    figure: <JumpSequence terms={[1, 2, 4, 7, 11, 16]} jumps={['+1', '+2', '+3', '+4', '+5']} ellipsis />,
    caption: 'Egyre nagyobb lépések: a lépések maguk is sorozatot alkotnak (1, 2, 3, 4, 5, …), és annak már egyszerű a szabálya.',
  },
  {
    type: 'text',
    body: `*Miért segít a lépések leírása?* Mert a bonyolultnak látszó sorozat mögött sokszor egy **egyszerűbb sorozat** rejlik: a lépések sorozata. Ha ott megvan a szabály, a következő lépést is tudod, és abból a következő tagot.`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `Ha a különbségek gyorsan nőnek, és közben a tagok **mindig ugyanannyiszor** nagyobbak az előzőnél, akkor szorzásos a szabály. *Szemléltetés:* 3, 6, 12, 24: a különbségek 3, 6, 12 (nem állandók), de minden tag az előző **kétszerese**.`,
  },

  // ── 3. A szabály szavakkal és a hiányzó tag ────────────────
  { type: 'section', title: 'A szabály szavakkal és a hiányzó tag' },
  {
    type: 'text',
    body: `A felvételin gyakran azt is kérik, hogy **fogalmazd meg a szabályt**. A jó szabályból bárki, aki csak a szabályt olvassa, fel tudja írni a sorozatot. Ezért két dolgot kell tartalmaznia:`,
  },
  {
    type: 'rule',
    title: 'Egy teljes szabály',
    body: `1. **Honnan indul** a sorozat (mi az első tag)?
2. **Mit csinálunk** lépésről lépésre?

*Szemléltetés:* „Az első tag 5, és minden további tag **4-gyel nagyobb** az előzőnél.” Ebből: 5, 9, 13, 17, …

A „4-gyel nő” önmagában kevés, mert a 2, 6, 10, … és a 7, 11, 15, … is 4-gyel nő.`,
  },
  {
    type: 'text',
    body: `**Hiányzó tag a sor közepén.** Ha a sorozatból kimaradt egy tag, a két szomszédja segít: a bal oldali szomszédból a szabállyal kiszámolod, és a jobb oldali szomszéddal **ellenőrzöd**.`,
  },
  {
    type: 'figure',
    figure: <JumpSequence terms={[6, 10, '?', 18, 22]} jumps={['+4', '?', '?', '+4']} />,
    caption: 'A 6 → 10 és a 18 → 22 lépés is +4. Ezért a hiányzó tag $10 + 4 = 14$, és ellenőrzésként $14 + 4 = 18$ ✓.',
  },
  {
    type: 'text',
    levels: FELSO,
    body: `Ha a lépés állandó, és **két ismert tag között több tag hiányzik**, oszd el a két ismert tag különbségét a lépések számával. *Szemléltetés:* 5, ?, ?, 20: az 5-től a 20-ig 3 lépés van, a különbség 15, tehát egy lépés $15 : 3 = 5$. A hiányzó tagok: 10 és 15.`,
  },
  {
    type: 'mistake',
    title: '„Két tagból biztosan tudom a szabályt”',
    wrong: `„A sorozat 2, 4, … Ez biztosan kettesével nő, tehát a következő tag 6.”`,
    why: `Két tagból a szabály **nem egyértelmű**: a 2, 4 után jöhet 6 (mindig +2), de jöhet 8 is (mindig a kétszerese). Ezért adnak a feladatok általában legalább 3–4 tagot.`,
    right: `Csak akkor fogadj el egy szabályt, ha **minden** megadott tagra igaz. Ha kevés a tag, írd le, melyik szabályt választottad.`,
  },

  // ── 4. Ismétlődő minták ────────────────────────────────────
  { type: 'section', title: 'Ismétlődő minták' },
  {
    type: 'definition',
    term: 'Ismétlődő (periodikus) minta',
    body: `Olyan sorozat, amelyben **ugyanaz a csoport ismétlődik** újra és újra, mindig ugyanabban a sorrendben. A csoportban lévő elemek száma a minta **hossza** (más néven periódusa).`,
  },
  {
    type: 'figure',
    figure: (
      <PeriodPattern
        items={[
          { s: 'circle', c: 'piros' },
          { s: 'circle', c: 'kék' },
          { s: 'circle', c: 'kék' },
          { s: 'circle', c: 'sárga' },
          { s: 'circle', c: 'piros' },
          { s: 'circle', c: 'kék' },
          { s: 'circle', c: 'kék' },
          { s: 'circle', c: 'sárga' },
          { s: 'circle', c: 'piros' },
          { s: 'circle', c: 'kék' },
        ]}
        period={4}
      />
    ),
    caption: 'Gyöngysor: a piros, kék, kék, sárga csoport ismétlődik. A minta hossza 4.',
  },
  {
    type: 'text',
    body: `Az ismétlődő mintánál a kulcs: **minden csoport ugyanott ér véget.** A fenti gyöngysorban a 4., 8., 12., 16., … gyöngy mindig sárga, vagyis a **4 többszörösei** a csoportok végei. Utána a minta elölről kezdődik.

*Szemléltetés:* melyik a 10. gyöngy? A 8. a második csoport vége (sárga), a 9. újra piros, a 10. kék.`,
  },
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `Ha távolabbi elemre kérdeznek rá, **csoportokban** számolj: keresd meg a hozzá legközelebbi, de nála nem nagyobb csoportvéget, és onnan lépj tovább egyenként.`,
  },
  {
    type: 'rule',
    title: 'Távoli elem maradékos osztással',
    levels: FELSO,
    body: `Az $n$-edik elem megkeresése, ha a minta hossza $p$:
1. Osszd el: $n : p$ = hányados, **maradék** $m$.
2. A hányados megmondja, hány **teljes csoport** telt el; ezek nem érdekesek.
3. A maradék megmondja, hányadik elem a **következő** csoportban: az $m$-edik.
4. Ha a maradék **0**, akkor a keresett elem éppen egy csoport **utolsó** eleme.

*Szemléltetés:* a fenti gyöngysor 30. gyöngye: $30 : 4 = 7$, maradék $2$. Hét teljes csoport után a 2. elem jön: **kék**.`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `*Miért jó ez?* Mert a 100. vagy a 2026. elemhez nem kell száz vagy kétezer gyöngyöt lerajzolni: a teljes csoportok „kiesnek”, csak a maradék számít.`,
  },

  // ── 5. Növekvő alakzatsorozatok ────────────────────────────
  { type: 'section', title: 'Növekvő alakzatsorozatok' },
  {
    type: 'text',
    body: `Az alakzatsorozatban minden ábra **nagyobb** az előzőnél: több gyufaszál, pötty vagy négyzet van benne. Ha megszámolod, hány darabból áll egy-egy ábra, **számsorozatot** kapsz, és innen a megszokott módon dolgozhatsz.`,
  },
  {
    type: 'figure',
    figure: <MatchFigures kind="squares" counts={[1, 2, 3]} showCounts />,
    caption: 'Gyufaszálból kirakott négyzetsor. A gyufák száma: 4, 7, 10, … Minden új ábrához 3-mal több gyufa kell.',
  },
  {
    type: 'text',
    body: `Ne csak a számokat nézd, **nézd a rajzot is**: mi kerül hozzá az új ábrához? Minden új négyzethez csak **3** gyufa kell (fent, lent és jobb oldalt), mert a bal oldala az előző négyzettel **közös**. Így már azt is érted, *miért* nő a sorozat mindig 3-mal.`,
  },
  {
    type: 'rule',
    title: 'Számolj a rajzból!',
    levels: FELSO,
    body: `A rajz felbontása megmutatja a szabályt. A négyzetsornál:
- van **1** gyufa a bal szélen,
- és **minden négyzethez** még **3** gyufa tartozik.

Ezért a 10. ábrán (10 négyzet) $1 + 10 \\cdot 3 = 31$ gyufa van. Ugyanezt kapod így is: az 1. ábra 4 gyufa, és még 9 négyzetet teszünk hozzá: $4 + 9 \\cdot 3 = 31$.`,
  },
  {
    type: 'definition',
    term: 'Négyzetszámok',
    levels: NYOLCADIK,
    body: `Az $n$-edik négyzetszám $n \\cdot n = n^2$: ennyi pötty fér egy $n$ soros, $n$ oszlopos négyzetbe. A négyzetszámok: 1, 4, 9, 16, 25, …

A különbségek a páratlan számok (3, 5, 7, 9, …), mert a következő négyzethez egy „sarkot” teszünk: egy sort, egy oszlopot és a sarokpöttyöt.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <DotPattern kind="square" ns={[1, 2, 3, 4]} />,
    caption: 'Négyzetszámok: 1, 4, 9, 16.',
  },
  {
    type: 'definition',
    term: 'Háromszögszámok',
    levels: NYOLCADIK,
    body: `Pöttyökből háromszöget rakunk: az 1. sorba 1, a 2. sorba 2, … az $n$-edik sorba $n$ pöttyöt. Az $n$-edik háromszögszám $1 + 2 + \\ldots + n$. A háromszögszámok: 1, 3, 6, 10, 15, …

Lépésről lépésre egyre többet adunk hozzá: +2, +3, +4, +5, …`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <DotPattern kind="triangle" ns={[1, 2, 3, 4]} />,
    caption: 'Háromszögszámok: 1, 3, 6, 10.',
  },
  {
    type: 'rule',
    title: 'Az n-edik háromszögszám',
    levels: NYOLCADIK,
    body: `Két egyforma háromszöget fordítva egymás mellé illesztve egy $n$ soros, $(n + 1)$ oszlopos téglalapot kapunk. Ennek a **fele** a háromszögszám:

$$
1 + 2 + \\ldots + n = \\frac{n \\cdot (n + 1)}{2}
$$`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <TriangleDoubling n={4} />,
    caption: '$n = 4$: a téglalapban $4 \\cdot 5 = 20$ pötty van, egy háromszögben ennek fele, $10$.',
  },

  // ── 6. Bemenet és kimenet ──────────────────────────────────
  { type: 'section', title: 'Bemenet és kimenet: gép és táblázat' },
  {
    type: 'text',
    body: `A „számológép” egy olyan szabály, amely **minden bemenettel ugyanazt** csinálja. Beteszel egy számot, a gép elvégzi a műveleteket, és kiadja az eredményt (kimenet).`,
  },
  {
    type: 'figure',
    figure: <IoMachine rule="· 3, majd − 2" input="5" output="13" />,
    caption: 'A gép a bemenetet megszorozza 3-mal, majd elvesz belőle 2-t: $5 \\cdot 3 - 2 = 13$.',
  },
  {
    type: 'rule',
    title: 'Visszafelé: a kimenetből a bemenet',
    body: `Ha a kimenetet ismered, a gép lépéseit **fordított sorrendben** és **ellenkező** művelettel végezd:
- az utolsó lépéstől indulsz;
- a hozzáadás helyett elveszel, az elvétel helyett hozzáadsz, a szorzás helyett osztasz.

*Szemléltetés:* a fenti gépből 19 jött ki. Visszafelé: $19 + 2 = 21$, majd $21 : 3 = 7$. Ellenőrzés: $7 \\cdot 3 - 2 = 19$ ✓.`,
  },
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `A gép működését **táblázatba** is írhatjuk: felül a bemenetek, alul a kimenetek. Ha nem tudjuk, mit csinál a gép, a táblázat oszlopaiból kitalálhatjuk: nézd meg, hogyan lesz a felső számból az alsó, és ellenőrizd minden oszlopban.`,
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: <RuleTable labels={['bemenet', 'kimenet']} top={[2, 4, 6, 8]} bottom={[7, 9, 11, '?']} />,
    caption: 'Minden oszlopban a kimenet 5-tel nagyobb a bemenetnél ($2 + 5 = 7$, $4 + 5 = 9$, $6 + 5 = 11$), tehát a gép szabálya: „+ 5”.',
  },
  {
    type: 'text',
    levels: FELSO,
    body: `Egy sorozat is felírható táblázatként: felül a **sorszám**, alul a **tag**. A szabályt kétféleképpen nézheted:
- **vízszintesen:** mennyivel nő az alsó sor lépésenként;
- **függőlegesen:** hogyan lesz a sorszámból a tag. Ez a hasznosabb, mert ebből bármelyik tag kiszámolható.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <RuleTable labels={['sorszám', 'tag']} top={[1, 2, 3, 4, 5, 10]} bottom={[5, 8, 11, 14, '?', '?']} />,
    caption: 'Vízszintesen: az alsó sor mindig 3-mal nő. Függőlegesen: tag = 3 · sorszám + 2.',
  },
  {
    type: 'rule',
    title: 'Miért a lépés lesz a szorzó?',
    levels: FELSO,
    body: `Ha a sorszám **1-gyel** nő, a tag pedig mindig **3-mal**, akkor a tag a sorszám **3-szorosával** együtt nő. A „3 · sorszám” így 3, 6, 9, 12, … lenne; a tagok (5, 8, 11, 14) ennél mindig **2-vel** nagyobbak.

Ezért: tag = 3 · sorszám + 2. *Ellenőrzés:* $3 \\cdot 4 + 2 = 14$ ✓. A 10. tag: $3 \\cdot 10 + 2 = 32$.`,
  },

  // ── 7. A távoli tag kiszámolása ────────────────────────────
  { type: 'section', title: 'A távoli tag kiszámolása', levels: FELSO },
  {
    type: 'text',
    levels: FELSO,
    body: `A 20. vagy az 50. tagot végigszámolni lassú, és könnyű közben elszámolni. Ha a sorozat **mindig ugyanannyival nő** (vagy csökken), van rövidebb út: elég az első tag és a lépés.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <JumpSequence terms={[7, 11, 15, 19, 23]} jumps={['+4', '+4', '+4', '+4']} ellipsis showIndex />,
    caption: '5 tag között csak **4** lépés van. Ugyanígy az 1. tagtól a 20.-ig 19 lépés vezet.',
  },
  {
    type: 'rule',
    title: 'Első tag + lépések',
    levels: FELSO,
    body: `Az 1. tagtól az $n$-edikig **eggyel kevesebb** lépés van, mint ahányadik tagot keressük. Ezért:

**$n$-edik tag = első tag + ($n$ − 1) · lépés**

*Szemléltetés:* 7, 11, 15, 19, … 20. tagja: 19 lépés kell, $7 + 19 \\cdot 4 = 83$.`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `*Miért kevesebb eggyel?* Gondolj egy kerítésre: 5 oszlop között 4 rés van. Az első tag maga az „első oszlop”, ahhoz még nem adtunk hozzá semmit. A 2. taghoz 1 lépés kell, a 3.-hoz 2, …, a 20.-hoz 19.`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `Ez a módszer csak az **állandó lépésű** sorozatoknál működik. Szorzásos sorozatnál (2, 6, 18, …) vagy egyre nagyobb lépéseknél (1, 2, 4, 7, …) más út kell, ilyenkor sokszor a rajz vagy a táblázat segít.`,
  },

  // ── 8. Az n-edik tag képlete ───────────────────────────────
  { type: 'section', title: 'Az n-edik tag képlete', levels: NYOLCADIK },
  {
    type: 'definition',
    term: 'Az n-edik tag képlete',
    levels: NYOLCADIK,
    body: `Olyan kifejezés, amelybe a sorszámot ($n$) behelyettesítve megkapod a tagot. *Szemléltetés:* $a_n = 3n + 1$ esetén

$$
a_1 = 3 \\cdot 1 + 1 = 4, \\quad a_2 = 7, \\quad a_{10} = 3 \\cdot 10 + 1 = 31.
$$`,
  },
  {
    type: 'rule',
    title: 'Képlet állandó lépésnél',
    levels: NYOLCADIK,
    body: `Ha az első tag $a_1$, és a sorozat mindig $d$-vel nő (a $d$ a **különbség**), akkor

$$
a_n = a_1 + (n - 1) \\cdot d
$$

Ezt érdemes **rendezni**: $a_n = d \\cdot n + (a_1 - d)$.

*Szemléltetés:* 4, 7, 10, 13, …: $a_1 = 4$, $d = 3$, így $a_n = 4 + (n - 1) \\cdot 3 = 3n + 1$. Ez éppen a gyufás négyzetsor: 1 gyufa és minden négyzethez 3.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `*Ellenőrizd mindig* a kész képletet az első két-három tagon: helyettesíts be $n = 1$-et és $n = 2$-t. Ha nem a sorozat első tagjait kapod, valahol hibáztál.`,
  },
  {
    type: 'rule',
    title: 'Visszafelé: hányadik tag? Tagja-e?',
    levels: NYOLCADIK,
    body: `Ha azt kérdezik, hányadik tag egy szám, tedd egyenlővé a képlettel, és oldd meg $n$-re.
- Ha $n$ **pozitív egész** szám, akkor a szám tagja a sorozatnak, és $n$ a sorszáma.
- Ha $n$ **nem egész**, a szám **nem tagja** a sorozatnak.

*Szemléltetés* ($a_n = 3n + 1$): $3n + 1 = 100 \\Rightarrow 3n = 99 \\Rightarrow n = 33$, tehát a 100 a 33. tag. A 200-ra $3n = 199$, ami nem osztható 3-mal, tehát a 200 **nem** tagja a sorozatnak.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Kapcsolat a függvényekkel.** Ha a (sorszám; tag) párokat pontként ábrázolod, az állandó lépésű sorozat pontjai **egy egyenesen** vannak: a sorozat egy **lineáris függvény** értékei az $1, 2, 3, \\ldots$ helyeken. A $d$ különbség a függvény meredeksége. Ezt a függvényeknél részletesen is tanulod.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <SequencePoints a1={4} d={3} count={5} />,
    caption: 'Az $a_n = 3n + 1$ sorozat első öt tagja pontként. A pontok az $y = 3x + 1$ egyenesen vannak.',
  },

  // ── 9. Melyik módszert válasszam? ──────────────────────────
  { type: 'section', title: 'Melyik módszert válasszam?' },
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `| Ha… | akkor… |
|---|---|
| számsorozatot kell folytatni | írd a **lépéseket** a tagok közé, és keresd meg a szabályt |
| egy tag hiányzik | számold ki a bal szomszédból, **ellenőrizd** a jobb szomszéddal |
| ismétlődő a minta | keresd meg a **csoportot**, és számolj csoportokban |
| ábrák nőnek | számold meg a darabokat, és nézd meg, **mi kerül hozzá** |
| gép vagy táblázat van | nézd meg, mi lesz a bemenetből; visszafelé **fordított** művelettel |`,
  },
  {
    type: 'text',
    levels: HATODIK,
    body: `| Ha… | akkor… |
|---|---|
| a szabályt keresed | **lépések** a tagok közé; állandó különbség, szorzás, váltakozó vagy egyre nagyobb lépés |
| ismétlődő minta távoli eleme kell | **maradékos osztás** a minta hosszával |
| alakzatsorozat | bontsd fel a rajzot: mi az **állandó** rész, és mi jön **minden új darabbal** |
| állandó lépésű sorozat távoli tagja | **első tag + (sorszám − 1) · lépés** |
| táblázat sorszámmal | tag = lépés · sorszám + valami; ellenőrizd egy oszlopon |`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `| Ha… | akkor… |
|---|---|
| a szabályt keresed | **lépések** a tagok közé; állandó különbség, szorzás, váltakozó vagy egyre nagyobb lépés |
| ismétlődő minta távoli eleme kell | **maradékos osztás** a minta hosszával |
| alakzatsorozat | bontsd fel a rajzot; négyzet- és háromszögszámoknál használd az ismert képletet |
| állandó lépésű sorozat | $a_n = a_1 + (n - 1) \\cdot d$, rendezve $d \\cdot n + (a_1 - d)$ |
| „hányadik tag?”, „tagja-e?” | képlet = szám, megoldás $n$-re; **egész-e** az $n$? |`,
  },

  // ── Összefoglaló, önellenőrzés ─────────────────────────────
  {
    type: 'summary',
    levels: NEGYEDIK,
    items: [
      `Különböztesd meg a **sorszámot** (hányadik) és a **tagot** (mekkora).`,
      `A szabályt a **lépésekből** olvasd ki, és ellenőrizd **minden** tagon.`,
      `Egy teljes szabály megmondja, **honnan indul** a sorozat és **mit csinálunk** lépésenként.`,
      `Ismétlődő mintánál számolj **csoportokban**.`,
      `Gépnél visszafelé **fordított sorrendben, ellenkező művelettel** számolj.`,
    ],
  },
  {
    type: 'summary',
    levels: HATODIK,
    items: SUMMARY_FELSO,
  },
  {
    type: 'summary',
    levels: NYOLCADIK,
    items: [
      ...SUMMARY_FELSO,
      `**Képlet:** $a_n = a_1 + (n - 1) \\cdot d$; „hányadik tag?” → egyenlet, és nézd meg, **egész-e** az $n$.`,
      `Négyzetszámok: $n^2$; háromszögszámok: $\\frac{n(n + 1)}{2}$.`,
    ],
  },
  {
    type: 'check',
    questions: [
      {
        question: `Mi a 3, 8, 13, 18, … sorozat **4. tagja**?`,
        options: ['4', '18', '23'],
        correct: 1,
        feedback: `A 4. helyen a **18** áll. A 4 csak a sorszám, a 23 pedig az 5. tag.`,
      },
      {
        question: `Mi a 2, 6, 18, 54, … sorozat szabálya?`,
        options: ['Mindig 4-gyel nő', 'Minden tag az előző háromszorosa', 'Egyre nagyobb a lépés: +4, +12, +36, …, más szabály nincs'],
        correct: 1,
        feedback: `$2 \\cdot 3 = 6$, $6 \\cdot 3 = 18$, $18 \\cdot 3 = 54$: minden tag az előző **háromszorosa**. A különbségek nem állandók, ezért a „+4” csak az első lépésre igaz.`,
      },
      {
        question: `A gép szabálya: „· 2, majd + 3”. Kijött a 17. Mi volt a bemenet?`,
        levels: NEGYEDIK,
        options: ['7', '10', '37'],
        correct: 0,
        feedback: `Visszafelé, fordított sorrendben: $17 - 3 = 14$, majd $14 : 2 = 7$. Ellenőrzés: $7 \\cdot 2 + 3 = 17$ ✓.`,
      },
      {
        question: `Egy 4 elemből álló csoport ismétlődik. Melyik elem a **40.**?`,
        levels: FELSO,
        options: ['A csoport első eleme', 'A csoport utolsó eleme', 'Nem lehet tudni'],
        correct: 1,
        feedback: `$40 : 4 = 10$, maradék **0**: a 40. elemmel éppen a 10. csoport ér véget, tehát az a csoport **utolsó** eleme.`,
      },
      {
        question: `Hány lépés vezet egy sorozat 1. tagjától a 20. tagjáig?`,
        levels: FELSO,
        options: ['19', '20', '21'],
        correct: 0,
        feedback: `Az 1. taghoz még nem lépünk, a 2.-hoz 1 lépés kell, …, a 20.-hoz **19**.`,
      },
      {
        question: `Tagja-e a 100 az $a_n = 3n + 2$ sorozatnak?`,
        levels: NYOLCADIK,
        options: ['Igen, a 33. tag', 'Nem, mert $3n = 98$, és a 98 nem osztható 3-mal', 'Igen, a 34. tag'],
        correct: 1,
        feedback: `$3n + 2 = 100 \\Rightarrow 3n = 98 \\Rightarrow n = 32{,}66\\ldots$, ami nem egész. A 32. tag 98, a 33. tag 101, a 100 kimarad.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Lépésenként megoldott példák az egyszerű folytatástól a képletes felvételi feladatokig, tipikus hibákkal és pontozott felvételi feladatokkal.`,
  },
];
