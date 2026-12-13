import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  CherryPickingFigure,
  NormalEmpiricalRuleFigure,
  PictogramDistortionFigure,
  SimpsonParadoxFigure,
  TruncatedAxisFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 15.3 Statisztikai elemzés és manipuláció – KIDOLGOZOTT FELADATOK.
 * Minden `basedOn` pontosan a `theory.tsx` egy-egy `section.title` értékével egyezik meg.
 */
export const statisztikaiElemzesExamples: GradLessonBlock[] = [
  // ── 1–7. Közös példák ────────────────────────────────────────
  {
    type: 'example',
    title: 'Két osztály dolgozatának összehasonlítása átlag és szórás alapján',
    difficulty: 1,
    basedOn: 'Adatsorok összehasonlítása: középértékek és szóródás',
    problem: `Két párhuzamos osztály ($11.\\text{A}$ és $11.\\text{B}$) megírta ugyanazt a $100$ pontos próbaérettségit:
- $11.\\text{A}$: átlag $\\bar{x}_A = 72$ pont, medián $\\text{Me}_A = 73$ pont, szórás $\\sigma_A = 6$ pont.
- $11.\\text{B}$: átlag $\\bar{x}_B = 72$ pont, medián $\\text{Me}_B = 76$ pont, szórás $\\sigma_B = 18$ pont.

a) Melyik osztály teljesített kiegyensúlyozottabban, és miért?
b) Mit sejtet a $11.\\text{B}$ osztályban az, hogy a medián ($76$) nagyobb az átlagnál ($72$)?`,
    steps: [
      {
        text: `**a)** Mindkét osztály számtani átlaga pontosan $72$ pont, tehát a középérték alapján nem dönthető el, melyik osztály volt egyenletesebb. A **szórás** viszont a $11.\\text{A}$-ban sokkal kisebb ($\\sigma_A = 6 < \\sigma_B = 18$), ami azt jelenti, hogy ott a tanulók pontszámai szorosabban az átlag körül helyezkedtek el.`,
      },
      {
        text: `**b)** A $11.\\text{B}$-ben $\\bar{x}_B = 72 < \\text{Me}_B = 76$, ami **balra ferde** eloszlásra utal: a tanulók többsége (legalább a fele) $76$ pont fölött teljesített, de néhány nagyon alacsony pontszám (kiugróan gyenge dolgozat) lefelé húzta az osztályátlagot és megnövelte a szórást.`,
      },
    ],
    answer: `a) A $11.\\text{A}$ osztály teljesített kiegyensúlyozottabban, mert sokkal kisebb a szórása ($6 < 18$). b) Néhány kiugróan alacsony pontszám lehúzta a $11.\\text{B}$ átlagát a medián alá (balra ferde eloszlás).`,
  },

  {
    type: 'example',
    title: 'Ferde eloszlás felismerése kisvállalati béreknél',
    difficulty: 1,
    basedOn: 'Az eloszlás alakja: szimmetrikus és ferde eloszlások',
    problem: `Egy $10$ fős grafikai stúdióban a havi nettó fizetések (ezer Ft-ban):
$$
280,\\; 300,\\; 300,\\; 320,\\; 340,\\; 360,\\; 380,\\; 400,\\; 420,\\; 1\\,900.
$$
a) Számítsd ki az átlagot, a mediánt és a móduszt!
b) Milyen ferdeségű az eloszlás, és melyik mutató ad valós képet egy átlagos dolgozó béréről?`,
    steps: [
      {
        text: `**a)** Az adatsor már növekvő sorrendben van ($n = 10$):
- **Átlag:** $\\bar{x} = \\dfrac{280 + 300 + 300 + 320 + 340 + 360 + 380 + 400 + 420 + 1900}{10} = \\dfrac{5000}{10} = 500\\text{ ezer Ft}$.
- **Medián:** az 5. és 6. adat átlaga: $\\text{Me} = \\dfrac{340 + 360}{2} = 350\\text{ ezer Ft}$.
- **Módusz:** a leggyakoribb adat: $\\text{Mo} = 300\\text{ ezer Ft}$ ($2$-szer szerepel).`,
      },
      {
        text: `**b)** Mivel $\\text{Mo} = 300 < \\text{Me} = 350 < \\bar{x} = 500$, az eloszlás erősen **jobbra ferde**. Az egyetlen kiugróan magas bér ($1\\,900\\text{ ezer Ft}$) annyira felfelé húzza az átlagot, hogy $10$ dolgozóból $9$ az átlag alatt keres! Ezért a **medián ($350\\text{ ezer Ft}$)** jellemzi reálisan a tipikus fizetést.`,
      },
    ],
    answer: `a) $\\bar{x} = 500$, $\\text{Me} = 350$, $\\text{Mo} = 300$ (ezer Ft). b) Jobbra ferde eloszlás; a medián ($350\\text{ ezer Ft}$) ad valós képet.`,
  },

  {
    type: 'example',
    title: 'Korreláció vagy ok-okozat? Kávéfogyasztás és várható élettartam',
    difficulty: 1,
    basedOn: 'Következtetések és korlátaik: korreláció vagy ok-okozat?',
    problem: `Egy nemzetközi összehasonlítás szerint azok az országok, ahol magasabb az egy főre jutó csokoládé- és kávéfogyasztás, magasabb várható élettartammal és több Nobel-díjassal rendelkeznek.
Egy bulvárcikk címe: *„Egyél több csokoládét, ha tovább akarsz élni és Nobel-díjat akarsz nyerni!”*
Cáfold a cikk következtetését statisztikai szempontból!`,
    steps: [
      {
        text: `A két mennyiség (csokoládéfogyasztás és várható élettartam / Nobel-díjak száma) között valóban lehet **pozitív korreláció (együttjárás)** az országok között, de a korreláció önmagában **nem bizonyít ok-okozati kapcsolatot**.`,
      },
      {
        text: `A háttérben egy nyilvánvaló **közös háttérváltozó (harmadik tényező)** áll: az országok **gazdasági fejlettsége és életszínvonala** (egy főre jutó GDP). A gazdagabb országokban egyszerre több pénz jut élvezeti cikkekre (csokoládé, kávé), jobb az egészségügy (magasabb élettartam) és többet költenek oktatásra, kutatásra (több Nobel-díjas).`,
      },
    ],
    answer: `A cikk összekeveri a korrelációt az ok-okozattal; a valódi közös háttérváltozó az országok gazdasági fejlettsége (életszínvonala).`,
  },

  {
    type: 'example',
    title: 'Csonkított függőleges tengely torzításának kiszámítása',
    difficulty: 2,
    basedOn: 'Félrevezető diagramok: csonkított tengely és torzított lépték',
    problem: `Egy reklámoszlopdiagram két internet-szolgáltató ügyfélelégedettségét hasonlítja össze: az A márka $92\\%$-ot, a B márka $98\\%$-ot ért el, de a függőleges tengely $90\\%$-tól indul.
a) Számítsd ki a két márka **valós arányát** és az elégedettségek közötti **százalékpontos eltérést**!
b) Hányszor magasabbnak látszik a B márka oszlopa az A márkáénál a csonkított diagramon?`,
    figure: <TruncatedAxisFigure maxWidth={480} />,
    steps: [
      {
        text: `**a)** A két elégedettség közötti abszolút különbség $98\\% - 92\\% = 6$ százalékpont ($6\\%\\text{p}$).
A valós arány:
$$
\\frac{98}{92} \\approx 1{,}065 \\quad (\\text{vagyis B csak } 6{,}5\\%\\text{-kal nagyobb A-nál}).
$$`,
      },
      {
        text: `**b)** Mivel a függőleges tengely $y_0 = 90\\%$-tól indul, az oszlopok látszólagos magasságai $92 - 90 = 2$ és $98 - 90 = 8$ egységnek felelnek meg. A vizuális magasságarány:
$$
\\frac{98 - 90}{92 - 90} = \\frac{8}{2} = 4.
$$
A csonkított tengely miatt tehát a B márka **négyszer** jobbnak látszik, miközben valójában csak $6{,}5\\%$-kal magasabb az értéke!`,
      },
    ],
    answer: `a) Eltérés: $6\\%\\text{p}$, valós arány $\\approx 1{,}065$. b) A csonkított ábrán $4$-szeresnek látszik a B oszlop.`,
  },

  {
    type: 'example',
    title: 'Piktogram területtorzítása és időszak-kivágás leleplezése',
    difficulty: 2,
    basedOn: 'Félrevezető diagramok: 3D-s perspektíva, piktogramok és időszak-kivágás',
    problem: `a) Egy ingatlaniroda plakátján a 2022-ben eladott $100$ lakást egy $3\\text{ cm}$ magas házikon, a 2024-ben eladott $200$ lakást pedig egy hozzá hasonló, $6\\text{ cm}$ magas házikon jelöli. Hányszoros a két ikon területének aránya a valós $2$-szeres növekedéshez képest?
b) Egy cég 2018–2025 közötti éves nyeresége (millió Ft-ban): $48, 42, 30, 22, 34, 46, 28, 18$. Hogyan tudna a cég marketingosztálya „dinamikus növekedést” mutatni az adatok meghamisítása nélkül?`,
    figure: <PictogramDistortionFigure maxWidth={480} />,
    steps: [
      {
        text: `**a)** A hasonlóság aránya $k = \\frac{6}{3} = 2$. Mivel a házikonok síkbeli (2D) hasonló alakzatok, a területük aránya a hasonlóság arányának **négyzete**:
$$
\\frac{T_2}{T_1} = k^2 = 2^2 = 4.
$$
Tehát a $2$-szeres eladás $4$-szeres területként jelenik meg — a torzítás $2$-szeres! Helyesen két azonos, $3\\text{ cm}$-es ikont kellett volna egymás fölé rajzolni.`,
      },
      {
        text: `**b)** Ha a teljes 2018–2025 időszakot nézzük, a nyereség $48$-ról $18\\text{ millió Ft}$-ra csökkent. Viszont **időszak-kivágással (cseresznyézéssel)**, ha csak a **2021–2023** éveket ábrázolják ($22 \\to 34 \\to 46\\text{ millió Ft}$), a diagram több mint kétszeres növekedést sugall — miközben elhallgatja a korábbi és későbbi visszaesést.`,
      },
    ],
    answer: `a) A területarány $4$-szeres (a valós $2$-szeres helyett). b) A 2021–2023-as időszak kiragadásával ($22 \\to 34 \\to 46$) hamis emelkedő trend mutatható.`,
  },

  {
    type: 'example',
    title: 'Százalék vs. százalékpont és kis bázis csapdája',
    difficulty: 2,
    basedOn: 'Statisztikai trükkök számokkal: átlag, medián és százalékpont',
    problem: `Egy helyi kis párt támogatottsága $3\\%$-ról $4{,}5\\%$-ra emelkedett egy év alatt.
a) Hány százalékponttal és hány százalékkal nőtt a támogatottság?
b) Egy másik hír szerint a városban „$150\\%$-kal nőtt a kerékpárlopások száma” egy adott héten, miközben a rendőrségi jelentés szerint az előző héten $2$, ezen a héten $5$ esetet regisztráltak. Igaz-e a százalékos adat, és miért lehet mégis félrevezető?`,
    steps: [
      {
        text: `**a)**
- **Százalékpontos változás:** $4{,}5 - 3 = 1{,}5$ százalékpont ($1{,}5\\%\\text{p}$).
- **Százalékos (relatív) változás:**
$$
\\frac{4{,}5 - 3}{3} \\cdot 100\\% = \\frac{1{,}5}{3} \\cdot 100\\% = 50\\%.
$$
Mindkét állítás igaz: $1{,}5$ százalékponttal, illetve $50\\%$-kal (másfélszeresére) nőtt a támogatottság.`,
      },
      {
        text: `**b)** A relatív növekedés valóban $\\frac{5 - 2}{2} \\cdot 100\\% = \\frac{3}{2} \\cdot 100\\% = 150\\%$, tehát a számítás **matematikailag igaz**. Mégis félrevezető, mert **nagyon kicsi bázisról** ($2$ eset) indult: $+3$ darab lopás egy héten már $150\\%$-os ugrásnak látszik, ami véletlen ingadozás is lehet.`,
      },
    ],
    answer: `a) $1{,}5$ százalékponttal, illetve $50\\%$-kal nőtt. b) A $150\\%$ számszerűleg igaz, de a nagyon kicsi bázis ($2$ eset) miatt eltúlozza a $+3$ esetnyi különbséget.`,
  },

  {
    type: 'example',
    title: 'Sajtóállítás ellenőrzése és cáfolata táblázatos adatokból',
    difficulty: 2,
    basedOn: 'Kritikai adatelemzés érettségi szöveges feladatokban',
    problem: `Egy webáruház 2021 és 2024 közötti reklamációs adatai:

| Év | Összes rendelés (db) | Reklamációk száma (db) |
| :---: | :---: | :---: |
| 2021 | $1\\,000$ | $30$ |
| 2022 | $2\\,000$ | $50$ |
| 2023 | $3\\,000$ | $60$ |
| 2024 | $4\\,000$ | $72$ |

Egy cikk a táblázat alapján azt írja: *„A webáruház minősége drámaian romlott, mert 2021 óta több mint duplájára ($30$-ról $72$-re) nőtt a reklamációk száma!”*
Döntsd el, igaz-e a következtetés, és támaszd alá számításokkal!`,
    figure: <CherryPickingFigure maxWidth={480} />,
    steps: [
      {
        text: `Az abszolút darabszám valóban nőtt ($30 \\to 72$, ami $2{,}4$-szeres), de eközben az összes rendelés száma **négyszeresére** ($1\\,000 \\to 4\\,000$) emelkedett! A minőség megítéléséhez a **relatív reklamációs arányt** kell kiszámítani minden évre:`,
      },
      {
        text: `- 2021: $\\dfrac{30}{1000} = 3{,}0\\%$
- 2022: $\\dfrac{50}{2000} = 2{,}5\\%$
- 2023: $\\dfrac{60}{3000} = 2{,}0\\%$
- 2024: $\\dfrac{72}{4000} = 1{,}8\\%$`,
      },
      {
        text: `A reklamációk aránya évről évre **csökkent** ($3{,}0\\%$-ról $1{,}8\\%$-ra, azaz $1{,}2$ százalékponttal, relatíve $40\\%$-kal javult)! A cikk azért félrevezető, mert az abszolút darabszámot a bázis (rendelésszám) növekedésének figyelembevétele nélkül értelmezte.`,
      },
    ],
    answer: `A következtetés **hamis**: bár a reklamációk száma nőtt, a rendelések számához viszonyított arányuk $3{,}0\\%$-ról $1{,}8\\%$-ra javult.`,
  },

  // ── 8–11. Emelt példák ───────────────────────────────────────
  {
    type: 'example',
    levels: EMELT,
    title: 'Rétegzett minta tervezése egy nagyváros lakosságából',
    difficulty: 2,
    basedOn: 'Mintavétel és reprezentativitás',
    problem: `Egy $80\\,000$ fős város felnőtt lakossága három korcsoportra oszlik: 18–34 évesek $20\\,000$ fő, 35–59 évesek $36\\,000$ fő, $60$ év felettiek $24\\,000$ fő.
a) Egy $400$ fős **rétegzett mintában** hány főt kell véletlenszerűen kiválasztani az egyes korcsoportokból?
b) Miért lenne rosszabb megoldás, ha egy helyi középiskola és egyetem környékén kérdeznének meg $400$ járókelőt?`,
    steps: [
      {
        text: `**a)** Számítsuk ki az egyes rétegek arányát, majd szorozzuk meg $n = 400$-zal ($n_i = n \\cdot \\frac{N_i}{N}$):
- 18–34 évesek: $\\dfrac{20\\,000}{80\\,000} \\cdot 400 = 0{,}25 \\cdot 400 = 100$ fő.
- 35–59 évesek: $\\dfrac{36\\,000}{80\\,000} \\cdot 400 = 0{,}45 \\cdot 400 = 180$ fő.
- $60$ év felettiek: $\\dfrac{24\\,000}{80\\,000} \\cdot 400 = 0{,}30 \\cdot 400 = 120$ fő.
Ellenőrzés: $100 + 180 + 120 = 400$ fő.`,
      },
      {
        text: `**b)** Az iskola és egyetem környékén végzett kérdezés **kényelmi mintavétel**: a fiatal (18–34 éves) korcsoport erősen felülreprezentált, a $60$ év felettiek pedig szinte teljesen kimaradnak, így a minta **nem reprezentatív** a város teljes lakosságára.`,
      },
    ],
    answer: `a) $100$, $180$ és $120$ fő. b) Kényelmi mintavétel lenne, amely felülreprezentálja a fiatalokat és nem reprezentatív.`,
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Önkiválasztásos és túlélési torzítás azonosítása',
    difficulty: 2,
    basedOn: 'Torzítások a mintavételben: önkiválasztás és túlélési torzítás',
    problem: `Azonosítsd a mintavételi torzítás típusát és magyarázd meg a hatását az alábbi két helyzetben!
a) Egy étterem-értékelő oldalon egy étteremnek $42$ darab $1$-es és $38$ darab $5$-ös értékelése van, miközben $3$-as értékelés alig akad.
b) Egy zenei blog azt állítja: *„Régen sokkal jobb zenéket írtak, hiszen a 70-es évekből ma csak zseniális klasszikusokat hallunk a rádióban, a mai dalok közt viszont rengeteg a gyenge!”*`,
    steps: [
      {
        text: `**a) Önkiválasztásos (önkéntes válaszadói) torzítás:** Azok a vendégek, akik átlagosan elégedettek voltak, ritkán írnak értékelést. Főleg azok veszik a fáradságot, akiknek **extrém rossz** vagy **extrém jó** élményük volt, ezért az értékelések kétpólusúak és nem tükrözik az összes vendég átlagos véleményét.`,
      },
      {
        text: `**b) Túlélési torzítás (survivorship bias):** A 70-es években is rengeteg gyenge, felejthető dal született, de ezeket az idő rostája kiszűrte — ma már csak a legjobb „túlélő” slágereket játsszák. A jelenlegi zenék közül viszont még a szűrés előtti teljes kínálatot halljuk.`,
      },
    ],
    answer: `a) Önkiválasztásos torzítás (a szélsőséges vélemények dominálnak). b) Túlélési torzítás (a múlt gyenge dalai kikoptak a köztudatból).`,
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Simpson-paradoxon két kórház gyógyulási statisztikájában',
    difficulty: 3,
    basedOn: 'A Simpson-paradoxon és a súlyozás hatása',
    problem: `Két kórház (A és B) egy adott műtét sikerességét rögzítette $100$–$100$ betegen, enyhe és súlyos esetekre bontva:
- **Enyhe esetek:** A kórház: $19/20$ gyógyult; B kórház: $72/80$ gyógyult.
- **Súlyos esetek:** A kórház: $40/80$ gyógyult; B kórház: $8/20$ gyógyult.

a) Számítsd ki a gyógyulási arányokat külön-külön az enyhe és a súlyos esetekben! Melyik kórház jobb?
b) Számítsd ki az **összesített** gyógyulási arányokat, és magyarázd meg az ellentmondást!`,
    figure: <SimpsonParadoxFigure maxWidth={480} />,
    steps: [
      {
        text: `**a)** Alcsoportonkénti gyógyulási arányok:
- **Enyhe esetek:** A: $\\frac{19}{20} = 95\\%$, B: $\\frac{72}{80} = 90\\%$ $\\Rightarrow$ **A jobb**.
- **Súlyos esetek:** A: $\\frac{40}{80} = 50\\%$, B: $\\frac{8}{20} = 40\\%$ $\\Rightarrow$ **A jobb**.`,
      },
      {
        text: `**b)** Összesített gyógyulási arányok:
- **A kórház:** $\\dfrac{19 + 40}{20 + 80} = \\dfrac{59}{100} = 59\\%$.
- **B kórház:** $\\dfrac{72 + 8}{80 + 20} = \\dfrac{80}{100} = 80\\%$.

Összesítve a B kórház tűnik sokkal jobbnak ($80\\% > 59\\%$), pedig mindkét betegcsoportban az A kórház eredményesebb! Ez a **Simpson-paradoxon**: az A kórházba túlnyomórészt súlyos betegek ($80\\%$) érkeztek, míg a B kórházba főleg enyhe esetek ($80\\%$). A helyes döntéshez a súlyosság szerinti bontást kell nézni, tehát **az A kórház a jobb**.`,
      },
    ],
    answer: `a) Enyhe: A $95\\%$ > B $90\\%$; súlyos: A $50\\%$ > B $40\\%$. b) Összesítve: A $59\\%$ < B $80\\%$ (Simpson-paradoxon a súlyos/enyhe esetek eltérő aránya miatt; az A kórház a jobb).`,
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Normális eloszlás empirikus szabálya és z-érték összehasonlítás',
    difficulty: 3,
    basedOn: 'Nagy adathalmazok jellemzése: haranggörbe és empirikus szabály',
    problem: `Egy országos kompetenciamérésen $20\\,000$ tanuló vett részt; a pontszámok közel normális eloszlásúak, $\\mu = 1600$ átlaggal és $\\sigma = 150$ szórással.
a) Körülbelül hány tanuló ért el $1450$ és $1900$ pont között?
b) Körülbelül hány tanuló szerzett $1900$ pontnál többet?
c) Dóra $1825$ pontot ért el ezen a mérésen, míg egy másik, $\\mu_2 = 70$, $\\sigma_2 = 10$ paraméterű teszten $88$ pontot. Melyik eredménye kiemelkedőbb?`,
    figure: <NormalEmpiricalRuleFigure maxWidth={480} />,
    steps: [
      {
        text: `**a)** Fejezzük ki a határokat $\\mu$ és $\\sigma$ segítségével:
- $1450 = 1600 - 150 = \\mu - 1\\sigma$,
- $1900 = 1600 + 2 \\cdot 150 = \\mu + 2\\sigma$.

A haranggörbe szimmetriája és a 68–95–99,7 szabály szerint:
- $[\\mu - \\sigma; \\mu]$ tartományban $\\frac{68\\%}{2} = 34\\%$,
- $[\\mu; \\mu + 2\\sigma]$ tartományban $\\frac{95\\%}{2} = 47{,}5\\%$.

Összesen $34\\% + 47{,}5\\% = 81{,}5\\%$, vagyis körülbelül $20\\,000 \\cdot 0{,}815 = 16\\,300$ tanuló.`,
      },
      {
        text: `**b)** $1900 = \\mu + 2\\sigma$. A $[\\mu - 2\\sigma; \\mu + 2\\sigma]$ sávon kívül $\\approx 5\\%$ esik, ennek fele ($2{,}5\\%$) van $\\mu + 2\\sigma$ fölött:
$$
20\\,000 \\cdot 0{,}025 = 500 \\text{ tanuló.}
$$`,
      },
      {
        text: `**c)** Standardizált eltérések ($z$-értékek):
$$
z_1 = \\frac{1825 - 1600}{150} = \\frac{225}{150} = +1{,}5, \\qquad z_2 = \\frac{88 - 70}{10} = \\frac{18}{10} = +1{,}8.
$$
Mivel $z_2 = 1{,}8 > z_1 = 1{,}5$, a második teszten elért $88$ pontos eredménye a relatíve kiemelkedőbb.`,
      },
    ],
    answer: `a) $\\approx 81{,}5\\%$, azaz kb. $16\\,300$ tanuló. b) $\\approx 2{,}5\\%$, azaz kb. $500$ tanuló. c) A második teszt ($z_2 = 1{,}8 > z_1 = 1{,}5$).`,
  },

  // ── 5 Tipikus hiba ───────────────────────────────────────────
  {
    type: 'mistake',
    title: 'Csonkított tengelyű oszlopdiagram vizuális arányának elfogadása',
    wrong: `A grafikonon a B oszlop háromszor magasabb, mint az A oszlop, tehát B háromszor jobb eredményt ért el.`,
    why: `Ha a függőleges tengely nem $0$-tól, hanem pl. $y_0 = 70$-től indul, akkor a $75$ és $85$ értékek oszlopmagasságai $5$ és $15$ egység (látszólag $3$-szoros!), miközben a valós arány csak $\\frac{85}{75} \\approx 1{,}13$.`,
    right: `Minden oszlopdiagramnál **először a függőleges tengely kezdőértékét** nézd meg, és mindig a leolvasott **valós számok** arányával ($y_2 / y_1$) számolj!`,
  },
  {
    type: 'mistake',
    title: 'Korreláció összekeverése az ok-okozati kapcsolattal',
    wrong: `A felmérés szerint akik több vitamint szednek, ritkábban betegszenek meg, tehát bizonyított, hogy ez a vitamin megelőzi a betegséget.`,
    why: `Az együttjárás mögött állhat **közös háttérváltozó** (pl. akik vitamint vesznek, jellemzően egészségtudatosabban is étkeznek és többet sportolnak). Ok-okozatot csak kontrollált kísérlet bizonyít.`,
    right: `Mindig fogalmazz pontosan: „a két változó között **együttjárás (korreláció)** látható, de a közös háttérváltozók miatt ez önmagában nem bizonyít ok-okozati kapcsolatot”.`,
  },
  {
    type: 'mistake',
    title: 'Százalék és százalékpont összekeverése',
    wrong: `A munkanélküliség $5\\%$-ról $6\\%$-ra emelkedett, tehát $1\\%$-kal nőtt.`,
    why: `Az $1$ a két százalékos adat **különbsége**, ami $1$ **százalékpont** ($1\\%\\text{p}$). A relatív (százalékos) növekedés valójában $\\frac{6 - 5}{5} = 20\\%$!`,
    right: `Különbségnél mindig írd ki: **$1$ százalékponttal** nőtt; relatív változásnál oszd el a kiindulási értékkel: **$20\\%$-kal** nőtt.`,
  },
  {
    type: 'mistake',
    title: 'Egyenlőtlen léptékű vízszintes tengely figyelmen kívül hagyása',
    wrong: `A vonaldiagram egyenletesen, egyenes vonal mentén emelkedik, tehát az eladások minden évben azonos mértékben nőttek.`,
    why: `Ha a vízszintes tengelyen egyenlő távolságra állnak a $2010, 2015, 2020, 2021, 2022$ feliratok, akkor az első két szakasz $5$–$5$ évet, az utolsók viszont csak $1$–$1$ évet jelölnek — az emelkedés valójában felgyorsult!`,
    right: `Mindig ellenőrizd a vízszintes tengely **időközeit** is: az egységnyi időre jutó változást ($\\frac{\\Delta y}{\\Delta t}$) hasonlítsd össze!`,
  },
  {
    type: 'mistake',
    title: 'Nem reprezentatív online szavazás általánosítása a teljes lakosságra',
    wrong: `Egy hírportál szavazásán $25\\,000$ emberből $78\\%$ támogatta a javaslatot, tehát a magyar lakosság $78\\%$-a egyetért vele.`,
    why: `Az internetes szavazás **önkiválasztásos**, és csak az adott portál olvasóit éri el. A nagy szavazatszám ($25\\,000$) **nem szünteti meg** a mintavételi torzítást!`,
    right: `A lakosságra csak **valószínűségi, reprezentatív (pl. rétegzett véletlen) mintából** szabad következtetni.`,
  },

  // ── 4 OH-pontozású érettségi mintafeladat ────────────────────
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű II. rész – Két futárszolgálat összehasonlítása és félrevezető reklám',
    points: 12,
    problem: `Két ételfutár-cég ($A$ és $B$) $7$–$7$ kiszállításának ideje percben:
- **A cég:** $24,\\; 26,\\; 28,\\; 30,\\; 32,\\; 34,\\; 36$
- **B cég:** $18,\\; 20,\\; 22,\\; 24,\\; 26,\\; 30,\\; 70$

a) Számítsd ki mindkét cég kiszállítási idejének számtani átlagát, mediánját és terjedelmét!
b) Melyik cég teljesített megbízhatóbban (egyenletesebben), és melyik céget érdemesebb választani, ha általában minél gyorsabban szeretnénk megkapni az ételt? Indokold a választ!
c) A B cég reklámjában egy oszlopdiagramon hasonlítja össze a két cég mediánját ($24$ és $30$ perc) úgy, hogy a függőleges tengely $21$ perctől indul. Hányszorosának tűnik az A cég oszlopa a B cégéhez képest ezen a diagramon, és mi a valós arány?`,
    steps: [
      {
        text: `**a)** Mindkét adatsor rendezett ($n = 7$):
- **A cég:**
  - Átlag: $\\bar{x}_A = \\dfrac{24 + 26 + 28 + 30 + 32 + 34 + 36}{7} = \\dfrac{210}{7} = 30$ perc.
  - Medián (4. adat): $\\text{Me}_A = 30$ perc.
  - Terjedelem: $R_A = 36 - 24 = 12$ perc.
- **B cég:**
  - Átlag: $\\bar{x}_B = \\dfrac{18 + 20 + 22 + 24 + 26 + 30 + 70}{7} = \\dfrac{210}{7} = 30$ perc.
  - Medián (4. adat): $\\text{Me}_B = 24$ perc.
  - Terjedelem: $R_B = 70 - 18 = 52$ perc.`,
      },
      {
        text: `**b)** Bár az átlaguk azonos ($30$ perc), az **A cég sokkal megbízhatóbb** (kiszámíthatóbb), mert terjedelme jóval kisebb ($12 < 52$ perc), nincs extrém késése.
Ha viszont a tipikus gyorsaság a fontos, a **B cég általában gyorsabb**: mediánja $24$ perc ($6$ perccel jobb), és $7$-ből $5$ esetben gyorsabb volt A legjobb idejénél is — de fennáll egy kiugró késés ($70$ perc) kockázata.`,
      },
      {
        text: `**c)** A valós arány:
$$
\\frac{30}{24} = 1{,}25 \\quad (\\text{vagyis A mediánja } 25\\%\\text{-kal nagyobb}).
$$
A $21$ perctől induló csonkított tengelyen a látszólagos oszlopmagasságok $30 - 21 = 9$ és $24 - 21 = 3$, így a vizuális arány:
$$
\\frac{9}{3} = 3.
$$
A grafikon félrevezetően **háromszoros** különbséget sugall a valós $1{,}25$-szeres helyett.`,
      },
    ],
    answer: `a) A: $\\bar{x}=30, \\text{Me}=30, R=12$; B: $\\bar{x}=30, \\text{Me}=24, R=52$. b) A kiszámíthatóbb, B tipikusan gyorsabb (medián $24$ perc). c) Vizuális arány $3$-szoros, valós arány $1{,}25$-szeres.`,
    scoring: [
      'a) A cég átlaga ($30$), mediánja ($30$), terjedelme ($12$): **2 pont**; B cég átlaga ($30$), mediánja ($24$), terjedelme ($52$): **3 pont**.',
      'b) Kiszámíthatóság indoklása a terjedelem/kiugró adat alapján: **2 pont**; tipikus gyorsaság indoklása a medián alapján: **1 pont**.',
      'c) Valós arány ($1{,}25$): **2 pont**; csonkított tengelyű vizuális arány ($9/3 = 3$) kiszámítása: **2 pont**.',
    ],
  },

  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű II. rész – Sajtódiagram és statisztikai állítások elemzése',
    points: 12,
    problem: `Egy város tömegközlekedési vállalata az alábbi adatokat tette közzé az utasok elégedettségéről:
- 2022-ben az utasok $72\\%$-a, 2024-ben $78\\%$-a volt elégedett.
- A bérleteladások $2022$-ben $10\\,000$ db, $2024$-ben $15\\,000$ db volt; ezt két hasonló buszikonnal ábrázolták úgy, hogy a 2024-es busz magassága és szélessége is $1{,}5$-szerese a 2022-esnek.

a) Hány százalékponttal és hány százalékkal nőtt az elégedett utasok aránya 2022-ről 2024-re? (A százalékos növekedést egy tizedesjegyre kerekítve add meg!)
b) Miért félrevezető a két buszikonból álló piktogram? Számítsd ki, hányszoros a nagyobb ikon területe a kisebbéhez képest!
c) Egy újságíró megállapította, hogy 2024 nyarán egyszerre nőtt a buszbérletek eladása és a fagylaltfogyasztás a városban, ezért azt írta: „a több fagyi miatt utaznak többen busszal”. Magyarázd meg, mi a logikai hiba ebben az állításban, és adj egy reális közös háttérváltozót!`,
    steps: [
      {
        text: `**a)**
- Százalékpontos növekedés: $78 - 72 = 6$ százalékpont ($6\\%\\text{p}$).
- Százalékos (relatív) növekedés:
$$
\\frac{78 - 72}{72} \\cdot 100\\% = \\frac{6}{72} \\cdot 100\\% = \\frac{100}{12}\\% \\approx 8{,}3\\%.
$$`,
      },
      {
        text: `**b)** Mivel a 2024-es buszikon mindkét mérete (magassága és szélessége is) $k = 1{,}5$-szerese a 2022-esnek, a hasonlóság miatt a területe:
$$
k^2 = 1{,}5^2 = 2{,}25\\text{-szerese}
$$
a kisebb ikon területének. Így a valós $1{,}5$-szeres bérleteladás-növekedést a grafikon $2{,}25$-szörösnek (túlzónak) mutatja.`,
      },
      {
        text: `**c)** Az újságíró összekeveri az **együttjárást (korrelációt)** az **ok-okozati kapcsolattal**. Reális közös háttérváltozó például a **nyári turizmus / nyári jó idő** (a városba érkező sok turista egyszerre vesz több buszbérletet és több fagylaltot).`,
      },
    ],
    answer: `a) $6$ százalékponttal, illetve $\\approx 8{,}3\\%$-kal nőtt. b) Területarány $1{,}5^2 = 2{,}25$-szeres a valós $1{,}5$-szeres helyett. c) Korreláció $\\ne$ ok-okozat; közös háttérváltozó pl. a nyári turizmus.`,
    scoring: [
      'a) $6$ százalékpont megadása: **2 pont**; $\\frac{6}{72} \\cdot 100\\% \\approx 8{,}3\\%$: **2 pont**.',
      'b) Területtorzítás felismerése: **2 pont**; $1{,}5^2 = 2{,}25$-szeres területarány kiszámítása: **2 pont**.',
      'c) Korreláció és ok-okozat megkülönböztetése: **2 pont**; reális közös háttérváltozó (pl. turizmus / jó idő) megnevezése: **2 pont**.',
    ],
  },

  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű II. rész – Rétegzett mintavétel és Simpson-paradoxon egyetemi felvételin',
    points: 14,
    problem: `Egy egyetem két karára (Műszaki és Bölcsész) jelentkező fiúk és lányok felvételi adatai:
- **Műszaki kar:** $200$ fiúból $120$-at vettek fel; $50$ lányból $35$-öt vettek fel.
- **Bölcsész kar:** $50$ fiúból $10$-et vettek fel; $200$ lányból $50$-et vettek fel.

a) Számítsd ki a felvételi arányokat külön-külön a Műszaki és a Bölcsész karon nemek szerint! Melyik nem felvételi aránya magasabb az egyes karokon?
b) Számítsd ki az **összesített** egyetemi felvételi arányt a fiúkra és a lányokra, és magyarázd meg a kapott ellentmondást!
c) Az egyetem hallgatói önkormányzata a $500$ jelentkezőből egy $100$ fős, a karok és nemek szerint **rétegzett mintát** szeretne kérdezni a felvételi eljárásról. Hány főt kell kiválasztani a négy csoportból (Műszaki fiú, Műszaki lány, Bölcsész fiú, Bölcsész lány)?`,
    steps: [
      {
        text: `**a)** Karonkénti felvételi arányok:
- **Műszaki kar:** fiúk $\\dfrac{120}{200} = 60\\%$, lányok $\\dfrac{35}{50} = 70\\%$ $\\Rightarrow$ **lányok aránya magasabb**.
- **Bölcsész kar:** fiúk $\\dfrac{10}{50} = 20\\%$, lányok $\\dfrac{50}{200} = 25\\%$ $\\Rightarrow$ **lányok aránya magasabb**.`,
      },
      {
        text: `**b)** Összesített felvételi arányok ($250$ fiú és $250$ lány):
- **Fiúk összesen:** $\\dfrac{120 + 10}{200 + 50} = \\dfrac{130}{250} = 52\\%$.
- **Lányok összesen:** $\\dfrac{35 + 50}{50 + 200} = \\dfrac{85}{250} = 34\\%$.

Bár **mindkét karon** a lányok felvételi aránya volt a magasabb, összesítve a fiúké lett jóval magasabb ($52\\% > 34\\%$). Ez a **Simpson-paradoxon**: a lányok $80\\%$-a a sokkal alacsonyabb felvételi arányú Bölcsész karra jelentkezett, míg a fiúk $80\\%$-a a magasabb felvételi arányú Műszaki karra. Így a karok közötti eltérő jelentkezési súlyozás megfordította az összesített arányt.`,
      },
      {
        text: `**c)** A mintavételi arány $\\dfrac{n}{N} = \\dfrac{100}{500} = \\dfrac{1}{5} = 20\\%$, így minden rétegből a létszám ötödét választjuk:
- Műszaki fiúk: $200 \\cdot 0{,}2 = 40$ fő,
- Műszaki lányok: $50 \\cdot 0{,}2 = 10$ fő,
- Bölcsész fiúk: $50 \\cdot 0{,}2 = 10$ fő,
- Bölcsész lányok: $200 \\cdot 0{,}2 = 40$ fő.
Ellenőrzés: $40 + 10 + 10 + 40 = 100$ fő.`,
      },
    ],
    answer: `a) Műszaki: fiúk $60\\%$, lányok $70\\%$; Bölcsész: fiúk $20\\%$, lányok $25\\%$. b) Összesítve: fiúk $52\\%$, lányok $34\\%$ (Simpson-paradoxon). c) $40, 10, 10, 40$ fő.`,
    scoring: [
      'a) A négy karonkénti arány pontos kiszámítása ($60\\%, 70\\%, 20\\%, 25\\%$): **4 pont**.',
      'b) Összesített arányok ($52\\%$ és $34\\%$): **3 pont**; a Simpson-paradoxon és a karok szerinti eltérő súlyozás szakszerű magyarázata: **3 pont**.',
      'c) A $20\\%$-os mintavételi arány és a négy réteglétszám ($40, 10, 10, 40$) megadása: **4 pont**.',
    ],
  },

  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű II. rész – Minőségellenőrzés normális eloszlással és grafikus torzítással',
    points: 14,
    problem: `Egy üdítőgyárban a palackokba töltött folyadék mennyisége közel normális eloszlású, $\\mu = 500\\text{ ml}$ átlaggal és $\\sigma = 4\\text{ ml}$ szórással. Egy műszakban $10\\,000$ palackot töltenek meg.
a) A 68–95–99,7 empirikus szabály segítségével becsüld meg, hány palack tartalmaz $496\\text{ ml}$ és $508\\text{ ml}$ közötti mennyiséget!
b) A gyár selejtnek minősíti a $492\\text{ ml}$-nél kevesebb folyadékot tartalmazó palackokat. Körülbelül hány selejtes palack várható egy műszakban?
c) A gyár egy új töltőgéppel $4\\text{ ml}$-ről $2\\text{ ml}$-re csökkentette a szórást. Egy belső prezentáción a két szórásértéket két 3D-s hengerrel (palackkal) ábrázolták úgy, hogy az új palack minden lineáris mérete fele a réginek. Hányszor kisebb a térfogata az új ikonnak, és miért félrevezető ez az ábrázolás?`,
    steps: [
      {
        text: `**a)** Fejezzük ki a határokat $\\mu = 500$ és $\\sigma = 4$ segítségével:
- $496 = 500 - 4 = \\mu - 1\\sigma$,
- $508 = 500 + 2 \\cdot 4 = \\mu + 2\\sigma$.

A haranggörbe szimmetriája miatt:
- $[\\mu - \\sigma; \\mu]$: $\\frac{68\\%}{2} = 34\\%$,
- $[\\mu; \\mu + 2\\sigma]$: $\\frac{95\\%}{2} = 47{,}5\\%$.

Összesen $34\\% + 47{,}5\\% = 81{,}5\\%$, azaz $10\\,000 \\cdot 0{,}815 = 8\\,150$ palack.`,
      },
      {
        text: `**b)** $492 = 500 - 2 \\cdot 4 = \\mu - 2\\sigma$. A $[\\mu - 2\\sigma; \\mu + 2\\sigma]$ tartományon kívül $\\approx 5\\%$ van, amelynek fele ($2{,}5\\%$) esik $\\mu - 2\\sigma = 492\\text{ ml}$ alá:
$$
10\\,000 \\cdot 0{,}025 = 250 \\text{ selejtes palack.}
$$`,
      },
      {
        text: `**c)** Ha egy térbeli (3D) test minden lineáris méretét $k = \\frac{1}{2}$-szeresére csökkentjük, akkor a térfogata:
$$
k^3 = \\left(\\frac{1}{2}\\right)^3 = \\frac{1}{8}\\text{-ára}
$$
csökken (vagyis $8$-szor kisebb lesz). Ez erősen félrevezető, mert a valós szórás csak a **felére** ($2$-szeresére) csökkent, a 3D-s piktogram viszont **$8$-szoros** javulást sugall!`,
      },
    ],
    answer: `a) $\\approx 81{,}5\\%$, kb. $8\\,150$ palack. b) $\\approx 2{,}5\\%$, kb. $250$ palack. c) A térfogat $8$-szor kisebb ($k^3 = 1/8$), ami erősen eltúlozza a valós $2$-szeres csökkenést.`,
    scoring: [
      'a) $496 = \\mu - \\sigma$ és $508 = \\mu + 2\\sigma$ felismerése: **2 pont**; $34\\% + 47{,}5\\% = 81{,}5\\%$ és $8\\,150$ palack: **3 pont**.',
      'b) $492 = \\mu - 2\\sigma$ felismerése: **2 pont**; $2{,}5\\%$ és $250$ palack kiszámítása: **3 pont**.',
      'c) $k^3 = (1/2)^3 = 1/8$ (8-szoros térfogatcsökkenés) kiszámítása: **2 pont**; a félrevezetés szakszerű indoklása: **2 pont**.',
    ],
  },
];
