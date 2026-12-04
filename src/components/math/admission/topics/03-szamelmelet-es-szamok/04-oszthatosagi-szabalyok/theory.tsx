import type { ExamType, LessonBlock } from '../../../types';
import {
  CompositeSplitCard,
  DigitSumDiagram,
  LastDigitsHighlight,
  MissingDigitPattern,
  ParityRulesGrid,
} from './figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

const SUMMARY_NEGYEDIK = [
  `**Páros számok:** az **egyesek** helyén 0, 2, 4, 6 vagy 8 áll (0 is páros!). **Páratlan számok:** az egyesek helyén 1, 3, 5, 7 vagy 9 áll.`,
  `**Paritás műveleteknél:** két azonos paritású szám összege vagy különbsége mindig **páros**; páros + páratlan = **páratlan**. Szorzat akkor páros, ha **legalább egy** tényezője páros.`,
  `**Oszthatóság 2-vel:** a szám **páros** (utolsó jegye 0, 2, 4, 6 vagy 8).`,
  `**Oszthatóság 5-tel:** az utolsó jegye **0 vagy 5**.`,
  `**Oszthatóság 10-zel:** az utolsó jegye **0**. (Ami 10-zel osztható, az 2-vel és 5-tel is osztható!)`,
  `**Számkártyás feladatoknál** először mindig az **utolsó jegyet** (és ha van 0, az első jegyet) rögzítsd!`,
];

const SUMMARY_HATODIK = [
  `**Utolsó 1 jegy dönt:** **2-vel** (0, 2, 4, 6, 8), **5-tel** (0, 5), **10-zel** (0).`,
  `**Utolsó 2 jegy dönt:** **4-gyel** (az utolsó két jegyből alkotott szám osztható 4-gyel), **25-tel** (00, 25, 50 vagy 75), **100-zal** (00).`,
  `**Számjegyek összege dönt:** **3-mal** (a jegyek összege osztható 3-mal), **9-cel** (a jegyek összege osztható 9-cel). Minden 9-cel osztható szám 3-mal is osztható, fordítva nem mindig!`,
  `**Összetett szabály:** **6-tal** akkor osztható, ha **2-vel és 3-mal is** osztható (páros, és a jegyek összege osztható 3-mal).`,
  `**Hiányzó számjegy pótlásakor** az utolsó jegyes feltételt ellenőrizd először, vagy keresd meg a számjegyek összegéből hiányzó maradékot.`,
];

const SUMMARY_NYOLCADIK = [
  ...SUMMARY_HATODIK,
  `**Utolsó 3 jegy dönt:** **8-cal** (az utolsó három jegy osztható 8-cal) és **1000-rel** (000).`,
  `**Összetett oszthatóság:** csak **relatív prím** tényezőkre szabad bontani! Így $12 \\to 3$ és $4$ (NEM $2$ és $6$!), $15 \\to 3$ és $5$, $18 \\to 2$ és $9$, $36 \\to 4$ és $9$, $45 \\to 5$ és $9$.`,
  `**Két hiányzó számjegy ($\\overline{3a7b}$):** mindig a **végződéses feltétellel** (2, 4, 5, 8, 25) kezdj, így azonnal leszűkül $b$, majd a jegyösszegből (3, 9) számold ki $a$-t.`,
  `**11-gyel oszthatóság:** a számjegyek váltakozó előjelű összege (vagy páratlan és páros helyen álló jegyek összegének különbsége) osztható 11-gyel.`,
];

/**
 * 3.4 Oszthatósági szabályok – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const oszthatosagTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `Honnan tudjuk **osztás elvégzése nélkül**, hogy egy hatalmas szám (például a 48 375) maradék nélkül elosztható-e 2-vel, 5-tel vagy 10-zel? Erre valók az **oszthatósági szabályok**! Ebben a leckében megismered a **páros és páratlan számok** tulajdonságait, a **2-vel, 5-tel, 10-zel** való oszthatóság gyors szabályát, valamint megnézzük, hogyan segítenek ezek a **számkártyás** és **hétköznapi szöveges** felvételi feladatokban.`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `Az **oszthatósági szabályok** a felvételi egyik leghasznosabb eszközei: pillanatok alatt eldöntheted velük egy nagy számról, hogy osztható-e 2-vel, 3-mal, 4-gyel, 5-tel, 6-tal, 8-cal, 9-cel, 12-vel vagy 36-tal — **írásbeli osztás nélkül**. Ráadásul a **hiányzó számjegyes** és a **számalkotós** feladatok szinte mindig ezekre épülnek. Ebben a leckében rendszerezzük az összes fontos szabályt, a **miértjüket**, és a tipikus felvételi buktatókat is.`,
  },

  // ── 1. Páros és páratlan számok, paritás ───────────────────
  { type: 'section', title: 'Páros és páratlan számok, paritás' },
  {
    type: 'definition',
    term: 'Páros és páratlan számok',
    body: `- **Páros szám:** az a természetes szám (egész szám), amely maradék nélkül osztható **2-vel**. Az egyesek helyén **0, 2, 4, 6 vagy 8** áll. *(Figyelem: a **0** is páros szám, mert $0 = 2 \\cdot 0$!)*
- **Páratlan szám:** nem osztható 2-vel (2-vel osztva 1 a maradék). Az egyesek helyén **1, 3, 5, 7 vagy 9** áll.`,
  },
  {
    type: 'rule',
    title: 'Paritási szabályok műveleteknél',
    body: `Sok feladatban egyáltalán nem kell kiszámolni a pontos eredményt, elég megnézni, **páros** vagy **páratlan** lesz-e:
- **Összeadás és kivonás:**
  - $\\text{páros} \\pm \\text{páros} = \\text{páros}$ (pl. $14 + 28 = 42$)
  - $\\text{páratlan} \\pm \\text{páratlan} = \\text{páros}$ (pl. $15 + 23 = 38$, $17 - 9 = 8$)
  - $\\text{páros} \\pm \\text{páratlan} = \\text{páratlan}$ (pl. $14 + 23 = 37$)
- **Szorzás:**
  - Ha van **legalább egy páros** tényező, a szorzat mindig **páros** ($2 \\cdot 17 \\cdot 35$ biztosan páros).
  - A szorzat **csak akkor páratlan**, ha **minden** tényezője páratlan ($3 \\cdot 5 \\cdot 7 = 105$).`,
  },
  {
    type: 'figure',
    figure: <ParityRulesGrid />,
    caption: 'Azonos paritású számok összege/különbsége páros; szorzatnál egyetlen páros tényező is elég a páros eredményhez.',
  },
  {
    type: 'text',
    levels: FELSO,
    body: `**Több tag összege:** több egész szám összege akkor és csak akkor **páratlan**, ha a tagok között **páratlan sok** páratlan szám van. Például 5 darab páratlan szám összege biztosan páratlan; 4 darab páratlan szám összege viszont páros.`,
  },
  {
    type: 'mistake',
    title: '„Páratlan + páratlan = páratlan”',
    wrong: `„A 13 és a 25 is páratlan, ezért az összegük is páratlan.”`,
    why: `A két „kilógó” 1-es maradék összeadódik ($1 + 1 = 2$), és újabb párt alkot. Így $13 + 25 = 38$, ami **páros**.`,
    right: `Két azonos paritású szám (két páros vagy két páratlan) összege és különbsége **mindig páros**.`,
  },

  // ── 2. Oszthatóság 2-vel, 5-tel és 10-zel ──────────────────
  { type: 'section', title: 'Oszthatóság 2-vel, 5-tel és 10-zel' },
  {
    type: 'rule',
    title: 'Az utolsó számjegy szabályai (2, 5, 10)',
    body: `Egy természetes szám akkor osztható:
- **2-vel**, ha az utolsó számjegye **0, 2, 4, 6 vagy 8** (vagyis páros szám);
- **5-tel**, ha az utolsó számjegye **0 vagy 5**;
- **10-zel**, ha az utolsó számjegye **0**.

*Miért elég csak az utolsó jegyet nézni?* Mert minden szám felbontható egy 10-zel osztható részre és az utolsó számjegyre: például $4738 = 473 \\cdot 10 + 8$. Mivel a $10$ osztható $2$-vel és $5$-tel is, a $473 \\cdot 10$ rész biztosan osztható $2$-vel, $5$-tel és $10$-zel — így már csak az utolsó jegy ($8$) dönt!`,
  },
  {
    type: 'figure',
    figure: (
      <LastDigitsHighlight
        digits={['4', '7', '3', '5']}
        highlightCount={1}
        divisorLabel="Oszthatóság 2-vel, 5-tel, 10-zel"
        ruleNote="A 4735 utolsó jegye 5 → 5-tel osztható, de 2-vel és 10-zel nem."
      />
    ),
    caption: 'A 2, 5 és 10 esetében mindig elég az utolsó (egyesek) jegyét megnézni.',
  },
  {
    type: 'text',
    body: `**Kapcsolat a három szabály között:**
- Ha egy szám **10-zel** osztható (0-ra végződik), akkor automatikusan **2-vel és 5-tel is** osztható!
- Fordítva: ha egy szám **2-vel és 5-tel is** osztható, akkor az utolsó jegye egyszerre van a $\\{0, 2, 4, 6, 8\\}$ és a $\\{0, 5\\}$ halmazban — vagyis csak **0** lehet, tehát a szám osztható **10-zel**.`,
  },

  // ── 3. Számkártyás és szöveges oszthatósági feladatok ──────
  { type: 'section', title: 'Számkártyás és szöveges oszthatósági feladatok' },
  {
    type: 'rule',
    title: 'Hogyan álljunk neki számkártyás oszthatósági feladatnak?',
    body: `Ha számkártyákból (vagy adott feltételek mellett) kell 2-vel, 5-tel vagy 10-zel osztható számot alkotni:
1. **Először az utolsó jegyet rögzítsd!** (Pl. 5-tel oszthatóhoz 0 vagy 5 kerülhet a végére.)
2. **Ügyelj a 0-ra!** Többjegyű szám **nem kezdődhet 0-val**. Ha a 0 a végére kerül (pl. 10-zel osztható), akkor az elejével már nincs ilyen gond; ha viszont az elejére kerülne, tedd a második helyre.
3. **Legnagyobb / legkisebb cél:** a végződés rögzítése után a maradék kártyákat rendezd **csökkenő** (legnagyobbhoz) vagy **növekvő** (legkisebbhez) sorrendbe.`,
  },
  {
    type: 'figure',
    figure: (
      <MissingDigitPattern
        slots={[
          { value: '≠ 0', label: 'első jegy', accent: 'rose' },
          { value: '?', label: 'középső jegyek', accent: 'indigo' },
          { value: '0 vagy 5', label: 'utolsó jegy (5-tel)', accent: 'purple' },
        ]}
        footer="Mindig a legszigorúbb helyeket (utolsó, majd első jegy) kösd le először!"
      />
    ),
    caption: 'A kártyás feladatoknál előbb a hátul lévő oszthatósági feltételt teljesítsük, aztán figyeljünk az első jegyre.',
  },
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `**Hétköznapi oszthatóság:** ha például 45 darab cukorkát szeretnél egyenlően szétosztani **5 fős** vagy **10 fős** csoportok között:
- 5 fős csoportokba szétosztható, mert a 45 utolsó jegye 5 ($45 : 5 = 9$ cukorka jut egy csoportba);
- 10 fős csoportokba nem osztható el maradék nélkül, mert nem 0-ra végződik (5 cukorka megmarad).`,
  },
  {
    type: 'mistake',
    title: '„Az 5-tel osztható szám csak 5-re végződik”',
    wrong: `„A 3, 0, 7, 5 kártyákból a legnagyobb 5-tel osztható szám a 7305.”`,
    why: `A **0-ra végződő** számok is oszthatók 5-tel! Ha a 0-t tesszük a végére, az értékes 5-ös kártya elöl maradhat, így sokkal nagyobb számot kapunk.`,
    right: `A legnagyobb 5-tel osztható szám a **7530** (hiszen $7530 > 7305$, és a 7530 is osztható 5-tel).`,
  },

  // ── 4. Oszthatóság 4-gyel, 25-tel, 100-zal és 8-cal ────────
  { type: 'section', title: 'Oszthatóság 4-gyel, 25-tel, 100-zal és 8-cal', levels: FELSO },
  {
    type: 'rule',
    title: 'Az utolsó 2 számjegy szabályai (4, 25, 100)',
    levels: FELSO,
    body: `Mivel $100 = 4 \\cdot 25$, minden $100$-zal osztható szám (vagyis minden egész százas) osztható $4$-gyel és $25$-tel is! Ezért egy többjegyű szám ($n \\ge 100$) felbontható százasokra és az utolsó két jegyre (pl. $5724 = 57 \\cdot 100 + 24$). Így csak az **utolsó két jegy** számít:
- **100-zal osztható**, ha az utolsó két jegye **00**.
- **4-gyel osztható**, ha az utolsó két jegyből álló kétjegyű szám osztható **4-gyel** (pl. $5724$, mert $24 : 4 = 6$; vagy $3808$, mert $08 = 8$ osztható 4-gyel).
- **25-tel osztható**, ha az utolsó két jegye **00, 25, 50 vagy 75**.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <LastDigitsHighlight
        digits={['5', '7', '2', '4']}
        highlightCount={2}
        divisorLabel="Oszthatóság 4-gyel és 25-tel"
        ruleNote="A 24 osztható 4-gyel → az egész 5724 is osztható 4-gyel!"
      />
    ),
    caption: 'A 4 és a 25 esetében az utolsó két jegyet együtt vizsgáljuk — nem az összegüket!',
  },
  {
    type: 'rule',
    title: 'Az utolsó 3 számjegy szabályai (8 és 1000)',
    levels: NYOLCADIK,
    body: `Mivel $1000 = 8 \\cdot 125$, az ezreseket jelölő rész mindig osztható 8-cal ($54\\,128 = 54 \\cdot 1000 + 128$). Ezért egy szám akkor osztható:
- **1000-rel**, ha az utolsó három jegye **000**;
- **8-cal**, ha az **utolsó három számjegyből** alkotott szám osztható **8-cal** (pl. $54\\,128$ osztható 8-cal, mert $128 : 8 = 16$).

*Gyors trükk 8-hoz:* ha a százasok jegye **páros**, elég az utolsó két jegyet nézni ($216$: 2 páros, és $16$ osztható 8-cal → jó!). Ha a százasok jegye **páratlan**, az utolsó két jegy 8-cal osztva **4 maradékot** kell adjon ($312$: $12 = 8 \\cdot 1 + 4$ → $312 : 8 = 39$, jó!).`,
  },
  {
    type: 'mistake',
    title: '„A 4-es szabályhoz elég csak az utolsó jegyet nézni”',
    levels: FELSO,
    wrong: `„A 314 osztható 4-gyel, mert a végén 4-es áll.”`,
    why: `A $10$ **nem** osztható 4-gyel, ezért a tízesek jegye is számít! A 14 nem osztható 4-gyel ($14 : 4 = 3$, maradék 2).`,
    right: `Mindig az **utolsó két jegyből álló számot** vizsgáld: a 314-nél a **14** nem osztható 4-gyel, a 324-nél a **24** osztható 4-gyel.`,
  },

  // ── 5. Oszthatóság 3-mal és 9-cel ──────────────────────────
  { type: 'section', title: 'Oszthatóság 3-mal és 9-cel', levels: FELSO },
  {
    type: 'rule',
    title: 'A számjegyek összegének szabálya (3 és 9)',
    levels: FELSO,
    body: `Egy természetes szám akkor osztható:
- **3-mal**, ha **számjegyeinek összege** osztható **3-mal**;
- **9-cel**, ha **számjegyeinek összege** osztható **9-cel**.

*Sőt, még a maradék is ugyanaz!* Bármely szám ugyanannyi maradékot ad 3-mal (illetve 9-cel) osztva, mint a számjegyeinek összege.

*Miért igaz ez?* Nézzük például a $471$-et:
$$
471 = 4 \\cdot (99 + 1) + 7 \\cdot (9 + 1) + 1 = (4 \\cdot 99 + 7 \\cdot 9) + (4 + 7 + 1)
$$
A $99$ és a $9$ osztható 9-cel (és így 3-mal is), tehát az első zárójel mindig osztható 3-mal és 9-cel — így pontosan a számjegyek összege ($4 + 7 + 1 = 12$) dönt!`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <DigitSumDiagram
        digits={['5', '2', '4', '7']}
        sum="18"
        note="18 osztható 9-cel (és 3-mal is) → 5247 osztható 9-cel és 3-mal!"
      />
    ),
    caption: 'A 3-mal és 9-cel oszthatóságnál nem a végződés számít, hanem az összes számjegy összege.',
  },
  {
    type: 'text',
    levels: FELSO,
    body: `**Gyorsítás nagy számoknál (9-es / 3-as kiejtés):** a jegyek összeadásakor a **0-kat, 9-eseket** (és a 9-re kiegészítő párokat, pl. $2 + 7$ vagy $4 + 5$) nyugodtan **hagyd ki**! A $9\\,364\\,518$-nál: a $9$ kiesik, $3 + 6 = 9$ kiesik, $4 + 5 = 9$ kiesik, $1 + 8 = 9$ kiesik → maradék $0$, tehát azonnal látszik, hogy osztható 9-cel!`,
  },
  {
    type: 'mistake',
    title: '„3-ra végződik, tehát osztható 3-mal”',
    levels: FELSO,
    wrong: `„A 23 és az 53 osztható 3-mal, mert az utolsó jegyük 3.”`,
    why: `A 3-as és a 9-es szabály **nem** az utolsó jegytől függ! A 23 jegyösszege $2 + 3 = 5$, ami nem osztható 3-mal.`,
    right: `Mindig a **számjegyek összegét** számold ki: például a 111 osztható 3-mal ($1 + 1 + 1 = 3$), pedig 1-re végződik.`,
  },

  // ── 6. Összetett oszthatóság: 6, 12, 15, 18, 36, 45 ────────
  { type: 'section', title: 'Összetett oszthatóság: 6, 12, 15, 18, 36, 45', levels: FELSO },
  {
    type: 'rule',
    title: 'Oszthatóság 6-tal',
    levels: FELSO,
    body: `Egy szám akkor és csak akkor osztható **6-tal**, ha egyszerre osztható **2-vel és 3-mal**:
- **páros** (utolsó jegye 0, 2, 4, 6 vagy 8), **ÉS**
- **számjegyeinek összege** osztható **3-mal**.

*Példa:* a $4128$ páros (8-ra végződik), és a jegyeinek összege $4 + 1 + 2 + 8 = 15$, ami osztható 3-mal → tehát $4128$ osztható **6-tal**.`,
  },
  {
    type: 'rule',
    title: 'Összetett szabályok: 12, 15, 18, 36, 45 (és miért relatív prím?)',
    levels: NYOLCADIK,
    body: `Sok összetett osztónál **két kisebb szabály együttes teljesülését** vizsgáljuk — de **CSAK akkor működik**, ha a két osztó **relatív prím** (azaz a legnagyobb közös osztójuk $1$, nincs közös prímtényezőjük)!

| Osztó | Helyes felbontás (relatív prímek) | Mit ellenőrzünk? |
|---|---|---|
| **6** | $2$ és $3$ | páros ÉS jegyösszeg osztható 3-mal |
| **12** | $3$ és $4$ | jegyösszeg osztható 3-mal ÉS utolsó 2 jegy osztható 4-gyel |
| **15** | $3$ és $5$ | utolsó jegy 0 vagy 5 ÉS jegyösszeg osztható 3-mal |
| **18** | $2$ és $9$ | páros ÉS jegyösszeg osztható 9-cel |
| **36** | $4$ és $9$ | utolsó 2 jegy osztható 4-gyel ÉS jegyösszeg osztható 9-cel |
| **45** | $5$ és $9$ | utolsó jegy 0 vagy 5 ÉS jegyösszeg osztható 9-cel |`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <CompositeSplitCard />,
    caption: 'A 12-t 3-ra és 4-re bontjuk, mert ezek relatív prímek. A 2 és 6 hibás: például a 18 osztható 2-vel és 6-tal is, mégsem osztható 12-vel!',
  },
  {
    type: 'mistake',
    title: 'Nem relatív prím tényezőkre bontás (12 ≠ 2 · 6)',
    levels: NYOLCADIK,
    wrong: `„A 30 osztható 2-vel és 6-tal is, tehát osztható 12-vel.” (Vagy: „36-tal osztható, ha 6-tal kétszer...” / „2-vel és 18-cal”.)`,
    why: `A 2 és a 6 **nem relatív prímek** (közös osztójuk a 2). A 18 vagy a 30 osztható 2-vel és 6-tal is, mégsem osztható 12-vel! Ugyanígy a **12** osztható 4-gyel és 6-tal, mégsem osztható 24-gyel.`,
    right: `Mindig **relatív prím** tényezőkre bonts: $12 \\to 3$ és $4$; $18 \\to 2$ és $9$; $24 \\to 3$ és $8$; $36 \\to 4$ és $9$.`,
  },

  // ── 7. Hiányzó számjegyek és 11-gyel oszthatóság ───────────
  { type: 'section', title: 'Hiányzó számjegyek és 11-gyel oszthatóság', levels: FELSO },
  {
    type: 'rule',
    title: 'Egy hiányzó számjegy pótlása',
    levels: FELSO,
    body: `Ha egy számban egy számjegy hiányzik (pl. $\\overline{4a72}$ vagy $53\\_4$), így találd meg az összes jó számjegyet:
1. **Ha az utolsó (1 vagy 2) jegy számít** (2, 4, 5, 10, 25): írd fel az összes 0–9 közötti lehetőséget, amelyik megfelel a végződésnek.
2. **Ha a számjegyek összege számít** (3 vagy 9): add össze az ismert jegyeket, keresd meg a legkisebb jó összeget, majd **3-asával** (3-mal oszthatóságnál) vagy **9-esével** (9-cel oszthatóságnál) lépkedj felfelé 9-ig!
   - *Példa:* $\\overline{4a72}$ osztható **3-mal**. Ismert jegyek összege: $4 + 7 + 2 = 13$. A 13 utáni 3-mal osztható számok: $15, 18, 21$ (a $24$-hez $a = 11$ kellene, az már nem számjegy). Így $a \\in \\{2, 5, 8\\}$.`,
  },
  {
    type: 'rule',
    title: 'Két hiányzó számjegy — mindig a végződéssel kezdj!',
    levels: NYOLCADIK,
    body: `Ha **két** hiányzó jegy van és összetett oszthatóságot kérnek (pl. $\\overline{3a7b}$ legyen osztható **36-tal**):
1. **Először a végződéses feltételt** vizsgáld ($4$, $5$, $8$, $25$, $2$), mert az közvetlenül leszűkíti $b$-t!
   - A $36 = 4 \\cdot 9$ esetén először a **4-gyel oszthatóságot** nézzük: a $\\overline{7b}$ kétjegyű szám akkor osztható 4-gyel, ha $b = 2$ ($72$) vagy $b = 6$ ($76$).
2. **Ezután esetenként vizsgáld a jegyösszeget** ($9$ vagy $3$):
   - Ha $b = 2$: a jegyösszeg $3 + a + 7 + 2 = 12 + a$, osztható 9-cel → $12 + a = 18 \\implies a = 6$ (a szám: **3672**).
   - Ha $b = 6$: a jegyösszeg $3 + a + 7 + 6 = 16 + a$, osztható 9-cel → $16 + a = 18 \\implies a = 2$ (a szám: **3276**).
3. Ha a szám első jegye a hiányzó ($a$), **ne feledd, hogy $a \\neq 0$**!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <MissingDigitPattern
        slots={[
          { value: '3', label: 'ezres (fix)', accent: 'fixed' },
          { value: 'a', label: '2. lépés: 9-es', accent: 'indigo' },
          { value: '7', label: 'tízes (fix)', accent: 'fixed' },
          { value: 'b', label: '1. lépés: 4-es!', accent: 'purple' },
        ]}
        footer="3a7b osztható 36-tal → előbb b ∈ {2, 6}, utána jöhet az a!"
      />
    ),
    caption: 'Kétismeretlenes feladatban mindig az utolsó jegyet kötő szabállyal (2, 4, 5, 8, 25) kezdünk.',
  },
  {
    type: 'rule',
    title: 'Kitekintés: oszthatóság 11-gyel',
    levels: NYOLCADIK,
    body: `Egy szám akkor osztható **11-gyel**, ha a páratlan helyeken álló jegyei összegének és a páros helyeken álló jegyei összegének **különbsége** osztható **11-gyel** (például $0$, $11$, $-11$, $22$).
- *Példa:* **7293** → egyik csoport: $7 + 9 = 16$, másik csoport: $2 + 3 = 5$. Különbségük: $16 - 5 = 11$, ami osztható 11-gyel → $7293 : 11 = 663$. ✓
- *Még egy példa:* **1331** → $(1 + 3) - (3 + 1) = 0$, ami osztható 11-gyel → $1331 = 11^3$. ✓`,
  },

  // ── Összefoglaló kártyák ───────────────────────────────────
  { type: 'summary', levels: NEGYEDIK, items: SUMMARY_NEGYEDIK },
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés ───────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Melyik állítás **igaz biztosan**, ha két **páratlan** számot összeadunk?`,
        levels: NEGYEDIK,
        options: ['Az összeg páratlan lesz', 'Az összeg páros lesz', 'Az összeg 5-tel osztható lesz'],
        correct: 1,
        feedback: `Két páratlan szám összege mindig **páros** (pl. $7 + 9 = 16$).`,
      },
      {
        question: `Az alábbiak közül melyik szám osztható **2-vel és 5-tel is**?`,
        options: ['425', '730', '618'],
        correct: 1,
        feedback: `Ami 2-vel és 5-tel is osztható, az 10-zel osztható, tehát **0-ra végződik**: **730**.`,
      },
      {
        question: `A **4, 0, 9, 5** számkártyákból (mindet egyszer használva) melyik a **legnagyobb** 5-tel osztható négyjegyű szám?`,
        levels: NEGYEDIK,
        options: ['9405', '9540', '9504'],
        correct: 1,
        feedback: `A 0-ra végződő szám is osztható 5-tel! Így az 5-ös kártya elöl maradhat: **9540**.`,
      },
      {
        question: `Melyik szám osztható **10-zel** az alábbiak közül?`,
        levels: NEGYEDIK,
        options: ['1205', '3450', '4002'],
        correct: 1,
        feedback: `A 10-zel osztható számok utolsó jegye 0 → **3450**.`,
      },
      {
        question: `Melyik szám osztható **4-gyel**?`,
        levels: FELSO,
        options: ['3514', '7128', '9042'],
        correct: 1,
        feedback: `Az utolsó két jegyet nézzük: 14 és 42 nem osztható 4-gyel, a **28** igen ($28 : 4 = 7$), tehát **7128**.`,
      },
      {
        question: `Milyen számjegy állhat az $a$ helyén, hogy a $\\overline{3a51}$ négyjegyű szám osztható legyen **9-cel**?`,
        levels: FELSO,
        options: ['0 vagy 9', 'csak 9', 'csak 0'],
        correct: 0,
        feedback: `Az ismert jegyek összege: $3 + 5 + 1 = 9$. Így $9 + a$ akkor osztható 9-cel, ha $a = 0$ vagy $a = 9$.`,
      },
      {
        question: `Melyik szám osztható **6-tal**?`,
        levels: FELSO,
        options: ['1233', '2418', '3512'],
        correct: 1,
        feedback: `A 6-tal oszthatósághoz párosnak kell lennie ÉS a jegyek összegének oszthatónak kell lennie 3-mal. A 2418 páros, és $2 + 4 + 1 + 8 = 15$ osztható 3-mal. (Az 1233 páratlan, a 3512 jegyösszege 11.)`,
      },
      {
        question: `Melyik két osztó teljesülését kell ellenőrizni ahhoz, hogy biztosak legyünk benne: egy szám osztható **12-vel**?`,
        levels: NYOLCADIK,
        options: ['2-vel és 6-tal', '3-mal és 4-gyel', '2-vel és 10-zel'],
        correct: 1,
        feedback: `A 2 és a 6 nem relatív prímek (pl. 18 osztható mindkettővel, mégsem osztható 12-vel). Helyesen: **3-mal és 4-gyel**.`,
      },
      {
        question: `Melyik szám osztható **11-gyel**?`,
        levels: NYOLCADIK,
        options: ['2541', '3412', '1453'],
        correct: 0,
        feedback: `A **2541**-nél $(2 + 4) - (5 + 1) = 6 - 6 = 0$, ami osztható 11-gyel ($2541 = 11 \\cdot 231$). A 3412-nél $(3 + 1) - (4 + 2) = -2$, az 1453-nál $(1 + 5) - (4 + 3) = -1$, egyik sem osztható 11-gyel.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Lépésenként kidolgozott példák minden nehézségi szinten: számkártyák, hiányzó jegyek, összetett oszthatóság és pontozott felvételi feladatok.`,
  },
];
