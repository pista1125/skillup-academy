import type { ExamType, LessonBlock } from '../../../types';
import { TapeDiagram, TrialTable } from '../../01-gondolkodasi-modszerek/06-szoveges-strategiak/figures';
import {
  AgeTimelineShift,
  CoinExchangeDiagram,
  ShoppingBudgetBar,
  ShoppingComparisonCard,
  TransferBars,
  UnitRateFlow,
} from './figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];
const ALSO: ExamType[] = ['8-osztaly', '6-osztaly'];

export const kovetkeztetesExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin a következtetéses feladatok jellemzően **kétféle vásárlási adat** összehasonlításában, **többszereplős életkor-eltolódásokban** vagy **kétcímletes pénzes/jegyes** feladatokban jelennek meg. Sokszor gyorsabb és hibamentesebb egy jól felépített **táblázatos kiküszöbölés**, mint egy kétismeretlenes egyenletrendszer — ugyanakkor fontos felismerni, mikor érdemes egyismeretlenes egyenletre váltani (4.7).`,
    typicalTasks: [
      'Két különböző összetételű vásárlási blokkból állapítsd meg egy-egy áru darabárát!',
      'Egy 3 fős család életkorának összege ma 84 év; hány évvel ezelőtt volt az összegük 60 év?',
      'Egy rendezvényre felnőtt- és diákjegyeket vettek adott darabszámban és összegben; hány felnőttjegyet vettek?',
    ],
  },
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályos felvételi egyik legjellegzetesebb feladata a **tallér–peták pénzváltás** (7. feladat típus), az **egységnyi mennyiségre következtetés**, a **többlépéses vásárlás**, valamint az **életkoros** feladat. Az egyenlet felírása itt még nem kötelező: a **csere-módszer** és az **állandó korkülönbség** szinte mindig tisztán elvezet a megoldáshoz.`,
    typicalTasks: [
      'Meseországban 1 tallér = 4 garas, 1 garas = 6 peták. Hány petákot ér 3 tallér és 5 garas?',
      'A pénztárcában 15 érme van (tallérok és petákok), összesen 43 peták értékben (1 tallér = 5 peták). Hány tallér van köztük?',
      'Bence és húga életkorának összege ma 20 év, Bence 6 évvel idősebb. Mennyi lesz a húg életkora 5 év múlva?',
    ],
  },
  {
    type: 'exam-focus',
    levels: NEGYEDIK,
    body: `A 4. osztályos felvételin a szöveges feladatoknál (jellemzően a 9. feladat, 5 pont) **egyenlet nélkül**, józan következtetéssel kell megoldani **vásárlásos és visszajárós**, **„legfeljebb hány darab”**, **gyűjtögetős**, **időszámításos** és **életkoros** helyzeteket. A megoldás végén mindig ellenőrizz vissza a szöveg minden mondatába!`,
    typicalTasks: [
      'Zoli 2000 Ft-ból vesz 2 darab 380 Ft-os kakaós csigát és 1 üveg 450 Ft-os tejet. Mennyi visszajárót kap?',
      'Anna 1800 Ft-ból vesz egy 520 Ft-os füzetet, a maradék pénzből pedig legfeljebb hány 240 Ft-os matricát tud venni?',
      'Peti 9 éves, bátyja 14 éves. Hány évvel lesz idősebb a báty 6 év múlva, és mennyi lesz akkor az életkoruk összege?',
    ],
  },

  // ── Alapfeladatok (difficulty: 1) ──────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Több tétel vásárlása és visszajáró',
    difficulty: 1,
    basedOn: 'Vásárlás, visszajáró és több tétel ára',
    levels: NEGYEDIK,
    problem: `Bori a papírboltban vett **$3$ darab** ceruzát darabonként **$190\\text{ Ft}$-ért**, és **$2$ darab** füzetet darabonként **$360\\text{ Ft}$-ért**. A pénztárnál egy **$2000\\text{ Ft}$-os** bankjeggyel fizetett. Mennyi visszajárót kapott?`,
    steps: [
      {
        text: `Számoljuk ki először a ceruzák és a füzetek árát külön-külön:
- $3$ ceruza ára: $3 \\cdot 190 = 570\\text{ Ft}$.
- $2$ füzet ára: $2 \\cdot 360 = 720\\text{ Ft}$.`,
      },
      {
        text: `Add össze a két összeget — ez a teljes fizetendő ár:
$$
570 + 720 = 1290\\text{ Ft}.
$$`,
        figure: (
          <ShoppingBudgetBar
            totalBudgetLabel="Fizetett: 2000 Ft"
            segments={[
              { label: '3 ceruza: 570', accent: 'indigo' },
              { label: '2 füzet: 720', accent: 'purple' },
            ]}
            remainderLabel="?"
            footer="Elköltve: 1290 Ft → mennyi marad a 2000 Ft-ból?"
          />
        ),
      },
      {
        text: `Vonjuk ki az elköltött összeget a $2000\\text{ Ft}$-ból:
$$
2000 - 1290 = 710\\text{ Ft}.
$$
**Ellenőrzés:** $570 + 720 + 710 = 2000\\text{ Ft}$. ✓`,
      },
    ],
    answer: `Bori $710\\text{ Ft}$ visszajárót kapott.`,
  },
  {
    type: 'example',
    title: 'Kötött tétel után legfeljebb hány darab vehető?',
    difficulty: 1,
    basedOn: 'Legfeljebb hány darab? (Maradékos osztás a boltban)',
    levels: NEGYEDIK,
    problem: `Máté **$2500\\text{ Ft}$-ot** kapott ajándékba. Ebből először megvesz egy **$680\\text{ Ft}$-os** tolltartót, majd a maradék pénzből minél több **$320\\text{ Ft}$-os** csokiszeletet szeretne venni. **Legfeljebb hány** csokiszeletet tud venni, és mennyi pénze marad?`,
    steps: [
      {
        text: `Először vonjuk le a biztosan megvett tolltartó árát:
$$
2500 - 680 = 1820\\text{ Ft}.
$$
Ennyi pénze marad a csokiszeletekre.`,
      },
      {
        text: `Nézzük meg, hányszor fér bele a $320\\text{ Ft}$ az $1820\\text{ Ft}$-ba (maradékos osztással vagy szorzással próbálva):
- $5 \\cdot 320 = 1600\\text{ Ft}$ (ez még belefér);
- $6 \\cdot 320 = 1920\\text{ Ft}$ (ez már több, mint $1820\\text{ Ft}$!).`,
      },
      {
        text: `Tehát legfeljebb **$5$ csokiszeletet** tud venni, és a maradék pénze:
$$
1820 - 1600 = 220\\text{ Ft}.
$$
*(Ellenőrzés: $680 + 5 \\cdot 320 + 220 = 680 + 1600 + 220 = 2500\\text{ Ft}$, és $220 < 320$. ✓)*`,
        figure: (
          <ShoppingBudgetBar
            totalBudgetLabel="Tolltartó után maradt: 1820 Ft | 1 csoki: 320 Ft"
            segments={[
              { label: '320', accent: 'emerald' },
              { label: '320', accent: 'emerald' },
              { label: '320', accent: 'emerald' },
              { label: '320', accent: 'emerald' },
              { label: '320', accent: 'emerald' },
            ]}
            remainderLabel="220 Ft"
            footer="5 csoki: 1600 Ft; a maradék 220 Ft kevesebb egy csoki áránál"
          />
        ),
      },
    ],
    answer: `Legfeljebb $5$ csokiszeletet tud venni, és $220\\text{ Ft}$-ja marad.`,
  },
  {
    type: 'example',
    title: 'Egységnyi mennyiség és többlépéses vásárlás',
    difficulty: 1,
    basedOn: 'Egységnyi mennyiségre következtetés',
    levels: FELSO,
    problem: `a) Egy pékségben **$4$ darab** ugyanolyan kifli **$540\\text{ Ft}$-ba** kerül. Mennyibe kerül **$7$ darab** ugyanilyen kifli?
b) $3$ csomag ropi és $1$ üveg ásványvíz együtt **$1160\\text{ Ft}$**. Tudjuk, hogy az ásványvíz **$120\\text{ Ft}$-tal drágább**, mint egy csomag ropi. Mennyibe kerül egy csomag ropi és mennyibe az ásványvíz?`,
    steps: [
      {
        text: `**a)** Következtessünk **1 darab** kifli árára:
$$
540 : 4 = 135\\text{ Ft/db}.
$$
Ebből $7$ kifli ára: $7 \\cdot 135 = \\mathbf{945\\text{ Ft}}$.`,
      },
      {
        text: `**b)** Ha az ásványvíz helyett is egy csomag ropit vettünk volna, $120\\text{ Ft}$-tal **kevesebbet** fizettünk volna:
$$
1160 - 120 = 1040\\text{ Ft}.
$$
Ez a $1040\\text{ Ft}$ pontosan $3 + 1 = \\mathbf{4}$ egyforma csomag ropi ára!`,
      },
      {
        text: `Tehát $1$ csomag ropi ára: $1040 : 4 = \\mathbf{260\\text{ Ft}}$.
Az ásványvíz $120\\text{ Ft}$-tal drágább, vagyis $260 + 120 = \\mathbf{380\\text{ Ft}}$.
**Ellenőrzés:** $3 \\cdot 260 + 380 = 780 + 380 = 1160\\text{ Ft}$. ✓`,
      },
    ],
    answer: `a) $945\\text{ Ft}$; b) egy csomag ropi $260\\text{ Ft}$, az ásványvíz $380\\text{ Ft}$.`,
  },
  {
    type: 'example',
    title: 'Következtetés egy zsemlére',
    difficulty: 1,
    basedOn: 'Egységnyi mennyiségre következtetés',
    levels: NEGYEDIK,
    problem: `A pékségben **$5$ zsemle** ára **$225\\text{ Ft}$**. Minden zsemle ugyanannyiba kerül.
a) Mennyibe kerül **$1$ zsemle**?
b) Mennyibe kerül **$8$ zsemle**?
c) Hány zsemlét kapsz **$405\\text{ Ft}$-ért**?`,
    steps: [
      {
        text: `**a)** Az $5$ zsemle árát osszuk el $5$-tel:
$$
225 : 5 = 45\\text{ Ft}.
$$`,
      },
      {
        text: `**b)** Az egy zsemle árából $8$ zsemle ára:
$$
8 \\cdot 45 = 360\\text{ Ft}.
$$
*(Gyors ellenőrzés: $8$ zsemle több, mint $5$, ezért többe is kerül: $360 > 225$. ✓)*`,
        figure: (
          <UnitRateFlow
            known={{ top: '5 zsemle', bottom: '225 Ft' }}
            unit={{ top: '1 zsemle', bottom: '45 Ft' }}
            target={{ top: '8 zsemle', bottom: '? Ft' }}
            divLabel=": 5"
            mulLabel="· 8"
          />
        ),
      },
      {
        text: `**c)** Most a pénzt ismerjük, és a darabszámot keressük. Hányszor van meg a $45$ a $405$-ben?
$$
405 : 45 = 9.
$$
*(Ellenőrzés: $9 \\cdot 45 = 405$. ✓)*`,
      },
    ],
    answer: `a) $45\\text{ Ft}$; b) $360\\text{ Ft}$; c) $9$ zsemlét.`,
  },
  {
    type: 'example',
    title: 'A visszajáróból egy darab ára',
    difficulty: 1,
    basedOn: 'Vásárlás, visszajáró és több tétel ára',
    levels: ALSO,
    problem: `Gergő **$3$ egyforma** kártyacsomagot vett. Egy **$5000\\text{ Ft}$-ossal** fizetett, és **$1730\\text{ Ft}$** visszajárót kapott. Mennyibe került **egy** kártyacsomag?`,
    steps: [
      {
        text: `A fizetett pénz két részből áll: a csomagok árából és a visszajáróból. Rajzoljuk le!`,
        figure: (
          <ShoppingBudgetBar
            totalBudgetLabel="Fizetett: 5000 Ft"
            segments={[{ label: '? Ft' }, { label: '? Ft' }, { label: '? Ft' }]}
            remainderLabel="1730 Ft"
            footer="3 csomag + visszajáró = 5000 Ft"
          />
        ),
      },
      {
        text: `A $3$ csomag együtt annyi, amennyi a visszajáró levonása után marad:
$$
5000 - 1730 = 3270\\text{ Ft}.
$$`,
      },
      {
        text: `A $3$ csomag egyforma, tehát egy csomag ára:
$$
3270 : 3 = 1090\\text{ Ft}.
$$
**Ellenőrzés:** $3 \\cdot 1090 + 1730 = 3270 + 1730 = 5000\\text{ Ft}$. ✓`,
      },
    ],
    answer: `Egy kártyacsomag $1090\\text{ Ft}$-ba került.`,
  },

  // ── Közepes feladatok (difficulty: 2) ──────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Gyűjtögetés és moziprogram időszámítása',
    difficulty: 2,
    basedOn: 'Gyűjtögetés és időtartamok kiszámítása',
    levels: NEGYEDIK,
    problem: `a) Flóra egy **$4200\\text{ Ft}$-os** társasjátékra gyűjt. Most **$1350\\text{ Ft}$-ja** van, és minden héten félre tud tenni **$450\\text{ Ft}$-ot** a zsebpénzéből. **Hány hét múlva** lesz elég pénze a játékra?
b) A rajzszakkör **$14\\text{ óra } 35\\text{ perc}$-kor** kezdődik, és **$1\\text{ óra } 40\\text{ perc}$-ig** tart. Hány óra hány perckor ér véget?`,
    steps: [
      {
        text: `**a)** Számoljuk ki, mennyi pénz hiányzik még Flórának:
$$
4200 - 1350 = 2850\\text{ Ft}.
$$`,
      },
      {
        text: `Nézzük meg, hány $450\\text{ Ft}$-os hét alatt jön össze legalább $2850\\text{ Ft}$:
- $6 \\cdot 450 = 2700\\text{ Ft}$ (ez még kevés, $150\\text{ Ft}$ hiányzik!);
- $7 \\cdot 450 = 3150\\text{ Ft}$ (ez már elég, még $300\\text{ Ft}$-ja meg is marad!).
Tehát a **$7$. hét** végén lesz meg a teljes összeg.`,
      },
      {
        text: `**b)** Adjunk hozzá a $14:35$-höz előbb **$1$ órát**: lesz **$15:35$**.
Most adjuk hozzá a **$40$ percet** kerek órára ugrással:
- $15:35 + 25\\text{ perc} = 16:00$;
- a $40$ percből még marad $40 - 25 = 15\\text{ perc}$;
- $16:00 + 15\\text{ perc} = \\mathbf{16:15}$.`,
      },
    ],
    answer: `a) $7$ hét múlva; b) $16\\text{ óra } 15\\text{ perc}$-kor ér véget.`,
  },
  {
    type: 'example',
    title: 'Életkorok eltolása és állandó korkülönbség',
    difficulty: 2,
    basedOn: 'Életkoros feladatok és az állandó korkülönbség',
    problem: `Emma és édesapja életkorának összege ma **$48$ év**. Az édesapa **$26$ évvel idősebb** Emmánál.
a) Hány évesek **most** külön-külön?
b) **Hány év múlva** lesz kettőjük életkorának összege **$64$ év**?`,
    steps: [
      {
        text: `**a)** Vond le a $26$ év korkülönbséget a $48$ évből:
$$
48 - 26 = 22\\text{ év}.
$$
Ez kétszer Emma jelenlegi életkora, tehát Emma most $22 : 2 = \\mathbf{11\\text{ éves}}$, az édesapa pedig $11 + 26 = \\mathbf{37\\text{ éves}}$.
*(Ellenőrzés: $11 + 37 = 48$, $37 - 11 = 26$. ✓)*`,
        figure: (
          <AgeTimelineShift
            olderName="Apa"
            youngerName="Emma"
            nowOlder="37 év"
            nowYounger="11 év"
            shiftLabel="+? év múlva"
            thenOlder="?"
            thenYounger="?"
            diffLabel="Δ = 26"
            footer="Most összeg: 48 év → cél összeg: 64 év"
          />
        ),
      },
      {
        text: `**b)** Mennyivel kell nőnie az életkoruk összegének?
$$
64 - 48 = 16\\text{ évvel}.
$$
Mivel **mindketten** ugyanannyit öregednek minden évben, együttesen évente $2$ évvel nő az összegük!`,
      },
      {
        text: `Tehát az eltelt idő: $16 : 2 = \\mathbf{8\\text{ év}}$.
**Ellenőrzés:** $8$ év múlva Emma $11 + 8 = 19$ éves, Apa $37 + 8 = 45$ éves, összegük $19 + 45 = 64$ év. ✓`,
      },
    ],
    answer: `a) Emma $11$ éves, az édesapa $37$ éves; b) $8$ év múlva lesz az összegük $64$ év.`,
  },
  {
    type: 'example',
    title: 'Pénzváltás: tallér, garas és peták',
    difficulty: 2,
    basedOn: 'Pénzváltás és csere (tallér–peták)',
    levels: FELSO,
    problem: `Tündérországban a következő pénzváltási szabályok érvényesek:
- $1\\text{ aranytallér} = 3\\text{ ezüstgaras}$,
- $1\\text{ ezüstgaras} = 6\\text{ rézpeták}$.

a) Hány **rézpetákot** ér **$2$ aranytallér és $4$ ezüstgaras**?
b) Lilinek **$100$ rézpetákja** van. A lehető legtöbbet szeretné átváltani **aranytallérra**, a maradékból pedig a lehető legtöbbet **ezüstgarasra**. Hány tallérja, garasa és petákja lesz?`,
    steps: [
      {
        text: `**a)** Először számoljuk ki, hány rézpetákot ér $1$ aranytallér:
$$
1\\text{ tallér} = 3 \\cdot 6 = 18\\text{ rézpeták}.
$$
Ezek után $2$ tallér $+ 4$ garas $= 2 \\cdot 18 + 4 \\cdot 6 = 36 + 24 = \\mathbf{60\\text{ rézpeták}}$.`,
      },
      {
        text: `**b)** Váltsuk át a $100$ petákból a lehető legtöbbet tallérra ($1\\text{ tallér} = 18\\text{ peták}$):
$$
100 : 18 = 5, \\quad \\text{maradék } 10 \\quad (\\text{mert } 5 \\cdot 18 = 90).
$$
Tehát lesz **$5$ aranytallérja**, és marad **$10$ rézpetákja**.`,
      },
      {
        text: `A megmaradt $10$ petákból váltsunk ezüstgarasra ($1\\text{ garas} = 6\\text{ peták}$):
$$
10 : 6 = 1, \\quad \\text{maradék } 4.
$$
Így lesz még **$1$ ezüstgarasa** és marad **$4$ rézpetákja**.
**Ellenőrzés:** $5 \\cdot 18 + 1 \\cdot 6 + 4 = 90 + 6 + 4 = 100$ peták. ✓`,
      },
    ],
    answer: `a) $60$ rézpeták; b) $5$ aranytallér, $1$ ezüstgaras és $4$ rézpeták.`,
  },
  {
    type: 'example',
    title: 'Két vásárlás összehasonlítása azonos tétellel',
    difficulty: 2,
    basedOn: 'Összehasonlító táblázat és egyik ismeretlen kiejtése',
    levels: NYOLCADIK,
    problem: `Az iskolai büfében Marci **$3$ szendvicset** és **$2$ teát** vett, és összesen **$2460\\text{ Ft}$-ot** fizetett. Barátja, Ádám **$3$ ugyanolyan szendvicset** és **$5$ ugyanolyan teát** vett, és **$3450\\text{ Ft}$-ot** fizetett. Mennyibe kerül **egy szendvics** és **egy tea**?`,
    steps: [
      {
        text: `Állítsuk egymás alá a két vásárlást! Figyeljük meg, hogy mindkét fiú pontosan **$3$ szendvicset** vett:`,
        figure: (
          <ShoppingComparisonCard
            row1Label="Marci:"
            row1Items={[{ label: '3 szendvics' }, { label: '2 tea' }]}
            row1Total="2460 Ft"
            row2Label="Ádám:"
            row2Items={[{ label: '3 szendvics' }, { label: '5 tea', highlight: true }]}
            row2Total="3450 Ft"
            diffSummary="Különbség: 3 tea = 3450 − 2460 = 990 Ft"
          />
        ),
      },
      {
        text: `Mivel a $3$ szendvics ára mindkét vásárlásban azonos, a két számla különbségét kizárólag az a $5 - 2 = \\mathbf{3}$ plusz tea okozza:
$$
3\\text{ tea ára} = 3450 - 2460 = 990\\text{ Ft} \\implies 1\\text{ tea ára} = 990 : 3 = \\mathbf{330\\text{ Ft}}.
$$`,
      },
      {
        text: `Helyettesítsük vissza Marci vásárlásába: $2$ tea ára $2 \\cdot 330 = 660\\text{ Ft}$, így $3$ szendvics ára:
$$
2460 - 660 = 1800\\text{ Ft} \\implies 1\\text{ szendvics ára} = 1800 : 3 = \\mathbf{600\\text{ Ft}}.
$$
**Ellenőrzés Ádámnál:** $3 \\cdot 600 + 5 \\cdot 330 = 1800 + 1650 = 3450\\text{ Ft}$. ✓`,
      },
    ],
    answer: `Egy szendvics $600\\text{ Ft}$, egy tea $330\\text{ Ft}$.`,
  },
  {
    type: 'example',
    title: 'Kiegyenlítés átadással',
    difficulty: 2,
    basedOn: 'Átadás, kiegyenlítés és átlag',
    problem: `Lilla **$34$**, Kende **$18$** gesztenyét gyűjtött.
a) Hány gesztenyét adjon Lilla Kendének, hogy **ugyanannyi** legyen nekik?
b) Ha ehelyett **Kende** ad Lillának $3$ gesztenyét, mennyivel lesz több gesztenyéje Lillának, mint Kendének?`,
    figure: <TransferBars names={['Lilla', 'Kende']} values={[34, 18]} moved={8} unitLabel="db" hideAfter />,
    steps: [
      {
        text: `**a)** A különbség most:
$$
34 - 18 = 16.
$$
Minden átadott gesztenye Lillától elvesz egyet **és** Kendéhez hozzáad egyet, ezért a különbség **felét** kell átadni: $16 : 2 = 8$ gesztenyét.`,
      },
      {
        text: `**Ellenőrzés:** Lilla: $34 - 8 = 26$, Kende: $18 + 8 = 26$. ✓ Az összeg előtte is, utána is $52$.`,
      },
      {
        text: `**b)** Kende ad $3$-at Lillának: Lillának $34 + 3 = 37$, Kendének $18 - 3 = 15$ gesztenyéje lesz. A különbség:
$$
37 - 15 = 22.
$$
*Másképp:* a $16$-os különbség $2 \\cdot 3 = 6$-tal nőtt: $16 + 6 = 22$. ✓`,
      },
    ],
    answer: `a) $8$ gesztenyét; b) Lillának $22$-vel több gesztenyéje lesz.`,
  },
  {
    type: 'example',
    title: 'Kétféle jármű: próbálgatás táblázattal',
    difficulty: 2,
    basedOn: 'Kétféle dolog együtt: próbálgatás táblázattal',
    levels: NEGYEDIK,
    problem: `A kerékpárkölcsönzőben kétkerekű és háromkerekű biciklik vannak, összesen **$12$ jármű**. A járműveknek együtt **$29$ kerekük** van. Hány háromkerekű bicikli van a kölcsönzőben?`,
    steps: [
      {
        text: `Két feltétel van: **$12$ jármű** és **$29$ kerék**. A járművek számát minden sorban megtartjuk, és egyesével cseréljük a kétkerekűt háromkerekűre:`,
        figure: (
          <TrialTable
            headers={['kétkerekű', 'háromkerekű', 'jármű', 'kerék']}
            rows={[
              ['12', '0', '12', '24'],
              ['11', '1', '12', '25'],
              ['10', '2', '12', '26'],
              ['…', '…', '12', '…'],
              ['?', '?', '12', '29'],
            ]}
            highlightRow={4}
          />
        ),
      },
      {
        text: `Észrevesszük: minden csere után **$1$-gyel több** a kerék, mert a háromkerekűnek $1$-gyel több kereke van. Ha mind kétkerekű, $24$ kerék van; $29$ kell, tehát $29 - 24 = 5$ cserét kell végezni.`,
      },
      {
        text: `Tehát $5$ háromkerekű és $12 - 5 = 7$ kétkerekű bicikli van.
**Ellenőrzés:** $7 + 5 = 12$ jármű ✓, $7 \\cdot 2 + 5 \\cdot 3 = 14 + 15 = 29$ kerék ✓.`,
      },
    ],
    answer: `$5$ háromkerekű bicikli van (és $7$ kétkerekű).`,
  },
  {
    type: 'example',
    title: 'Tyúkok és nyulak csere-módszerrel',
    difficulty: 2,
    basedOn: 'Pénzváltás és csere (tallér–peták)',
    levels: FELSO,
    problem: `Nagymama udvarán tyúkok és nyulak vannak. Összesen **$35$ fejet** és **$94$ lábat** számoltunk meg. Hány nyúl és hány tyúk van az udvaron?`,
    steps: [
      {
        text: `**Tételezzük fel**, hogy mind a $35$ állat tyúk. Ekkor $35 \\cdot 2 = 70$ láb lenne. Ez $94 - 70 = 24$ lábbal kevesebb a valódinál.`,
        figure: (
          <CoinExchangeDiagram
            rateLabel="tyúk: 2 láb | nyúl: 4 láb | 35 fej = 94 láb"
            leftTitle="Ha mind a 35 tyúk"
            leftValue="35 · 2 = 70 láb"
            rightTitle="Valóban"
            rightValue="94 láb (+24)"
            stepNote="1 csere (tyúk → nyúl): +2 láb | Hány csere kell?"
          />
        ),
      },
      {
        text: `Ha egy tyúkot nyúlra cserélünk, a fejek száma marad $35$, a lábak száma $4 - 2 = 2$-vel nő. A hiányzó $24$ lábhoz
$$
24 : 2 = 12
$$
cserére van szükség: tehát $12$ nyúl van.`,
      },
      {
        text: `A tyúkok száma: $35 - 12 = 23$.
**Ellenőrzés:** $12 + 23 = 35$ fej ✓, $12 \\cdot 4 + 23 \\cdot 2 = 48 + 46 = 94$ láb ✓.`,
      },
    ],
    answer: `$12$ nyúl és $23$ tyúk van az udvaron.`,
  },

  // ── Nehéz / felvételi szintű feladatok (difficulty: 3) ─────
  { type: 'section', title: 'Nehéz feladatok' },
  {
    type: 'example',
    title: 'Életkor és vásárlás összekapcsolva (4. osztályos szint)',
    difficulty: 3,
    basedOn: 'Életkoros feladatok és az állandó korkülönbség',
    levels: NEGYEDIK,
    problem: `Három testvér — Panni, Dani és Boti — életkorának összege ma **$29$ év**. Tudjuk, hogy:
- Boti most **$5$ éves**;
- Panni **$4$ évvel idősebb** Daninál.

a) Hány éves most **Dani** és **Panni**?
b) Mennyi lesz a **három testvér** életkorának összege **$6$ év múlva**?`,
    steps: [
      {
        text: `**a)** Először vonjuk le Boti életkorát ($5$ év) a három testvér összegéből:
$$
29 - 5 = 24\\text{ év}.
$$
Ennyi Panni és Dani életkorának összege most.`,
      },
      {
        text: `Panni $4$ évvel idősebb Daninál. Vonjuk le a $4$ év különbséget a $24$-ből:
$$
24 - 4 = 20\\text{ év}.
$$
Így Dani most $20 : 2 = \\mathbf{10\\text{ éves}}$, Panni pedig $10 + 4 = \\mathbf{14\\text{ éves}}$.
*(Ellenőrzés: $14 + 10 + 5 = 29$ év. ✓)*`,
      },
      {
        text: `**b)** Vigyázz, **három** testvérről van szó! $6$ év múlva mind a három testvér $6$ évet öregszik, tehát az összegük $3 \\cdot 6 = 18$ évvel nő:
$$
29 + 18 = \\mathbf{47\\text{ év}}.
$$
*(Ellenőrzés egyesével: $20 + 16 + 11 = 47$ év. ✓)*`,
      },
    ],
    answer: `a) Dani $10$ éves, Panni $14$ éves; b) $6$ év múlva az összegük $47$ év lesz.`,
  },
  {
    type: 'example',
    title: 'Kétcímletes csere-feladat (peták és tallér)',
    difficulty: 3,
    basedOn: 'Pénzváltás és csere (tallér–peták)',
    levels: FELSO,
    problem: `Egy ládában összesen **$18$ darab** érme van: csak **ezüstpetákok** és **aranytallérok**. Tudjuk, hogy $1\\text{ aranytallér} = 5\\text{ ezüstpeták}$, és a ládában lévő érmék összértéke pontosan **$58$ ezüstpeták**. Hány darab **aranytallér** és hány darab **ezüstpeták** van a ládában?`,
    steps: [
      {
        text: `Használjuk a **csere-módszert**! Tételezzük fel először, hogy **mind a $18$ érme ezüstpeták**:
Ekkor az összérték $18 \\cdot 1 = 18\\text{ peták}$ lenne.`,
        figure: (
          <CoinExchangeDiagram
            rateLabel="1 tallér = 5 peták | 18 érme = 58 peták"
            leftTitle="Ha mind a 18 peták"
            leftValue="18 peták"
            rightTitle="Valódi összérték"
            rightValue="58 peták (+40)"
            stepNote="1 csere: +4 peták | Kellő cserék: ?"
          />
        ),
      },
      {
        text: `Mennyivel kevesebb ez a valódi $58$ petáknál?
$$
58 - 18 = 40\\text{ peták} \\text{ hiányzik!}
$$`,
      },
      {
        text: `Ha **egy** ezüstpetákot kicserélünk **egy** aranytallérra, az érmék darabszáma továbbra is $18$ marad, az érték viszont $5 - 1 = \\mathbf{4\\text{ petákkal}}$ nő!
Hány érmét kell tehát kicserélni?
$$
40 : 4 = \\mathbf{10\\text{ aranytallér}}.
$$
Ekkor ezüstpetákból $18 - 10 = \\mathbf{8\\text{ darab}}$ van.
**Ellenőrzés:** $10 + 8 = 18$ érme, és az összérték $10 \\cdot 5 + 8 \\cdot 1 = 50 + 8 = 58$ peták. ✓`,
      },
    ],
    answer: `A ládában $10$ aranytallér és $8$ ezüstpeták van.`,
  },
  {
    type: 'example',
    title: 'Mikor lesz háromszor annyi idős?',
    difficulty: 3,
    basedOn: 'Életkoros feladatok és az állandó korkülönbség',
    levels: FELSO,
    problem: `Nagyapa most **$66$**, az unokája, Zente **$14$ éves**.
a) **Hány év múlva** lesz nagyapa pontosan **háromszor** annyi idős, mint Zente?
b) **Hány évvel ezelőtt** volt nagyapa **ötször** annyi idős, mint Zente?`,
    steps: [
      {
        text: `A korkülönbség most is, később is, korábban is ugyanannyi:
$$
66 - 14 = 52\\text{ év}.
$$`,
      },
      {
        text: `**a)** Amikor nagyapa háromszor annyi idős, Zente $1$ rész, nagyapa $3$ rész. A különbség $3 - 1 = 2$ rész, és ez $52$ év:
$$
1\\text{ rész} = 52 : 2 = 26\\text{ év}.
$$
Zente akkor $26$ éves lesz, ez $26 - 14 = 12$ év múlva következik be. (Nagyapa akkor $78$ éves: $78 = 3 \\cdot 26$. ✓)`,
        figure: (
          <TapeDiagram
            unit={70}
            rows={[
              { label: 'Zente', segs: [{ w: 1, text: '?' }] },
              { label: 'nagyapa', segs: [{ w: 1, text: '?' }, { w: 1, tone: 'extra' }, { w: 1, tone: 'extra' }] },
            ]}
            labelWidth={72}
            braces={[{ row: 1, from: 1, to: 3, text: '52 év', side: 'bottom' }]}
          />
        ),
      },
      {
        text: `**b)** Ötszörösnél a különbség $5 - 1 = 4$ rész $= 52$ év, így $1$ rész $= 52 : 4 = 13$ év. Zente akkor $13$ éves volt, ez $14 - 13 = 1$ évvel ezelőtt volt. (Nagyapa akkor $65$ éves: $65 = 5 \\cdot 13$. ✓)`,
      },
    ],
    answer: `a) $12$ év múlva; b) $1$ évvel ezelőtt.`,
  },
  {
    type: 'example',
    title: 'Átlag és kiegyenlítés',
    difficulty: 3,
    basedOn: 'Átadás, kiegyenlítés és átlag',
    levels: HATODIK,
    problem: `Négy barát matricát gyűjt. Dórának $12$, Emesének $18$, Ferinek $9$ matricája van, Gábor matricáinak számát nem tudjuk. A négy gyerek matricáinak **átlaga $15$**.
a) Hány matricája van Gábornak?
b) Gábor ad Ferinek néhány matricát, és ezután kettőjüknek ugyanannyi lesz. Hányat adott?`,
    steps: [
      {
        text: `**a)** Az átlagból visszaszámoljuk az összeget:
$$
\\text{összeg} = \\text{átlag} \\cdot \\text{darabszám} = 15 \\cdot 4 = 60.
$$
A három ismert gyereknek együtt $12 + 18 + 9 = 39$ matricája van, tehát Gábornak $60 - 39 = 21$.`,
      },
      {
        text: `**b)** Gábor és Feri különbsége $21 - 9 = 12$. Kiegyenlítéshez a különbség **felét** kell átadni: $12 : 2 = 6$ matricát.`,
        figure: (
          <TransferBars
            names={['Gábor', 'Feri']}
            values={[21, 9]}
            moved={6}
            unitLabel="db"
            footer="A különbség 12 volt: a fele, 6 matrica megy át, mindkettőjüknek 15 lesz."
          />
        ),
      },
      {
        text: `**Ellenőrzés:** Gábor $21 - 6 = 15$, Feri $9 + 6 = 15$. ✓ A négy gyerek összege nem változott ($60$), ezért az átlag is $15$ maradt.`,
      },
    ],
    answer: `a) Gábornak $21$ matricája van; b) $6$ matricát adott.`,
  },
  {
    type: 'example',
    title: 'Két átadás egy feladatban',
    difficulty: 3,
    basedOn: 'Átadás, kiegyenlítés és átlag',
    levels: NYOLCADIK,
    problem: `Ha Ádám ad Bálintnak $8$ bélyeget, akkor ugyanannyi bélyegük lesz. Ha viszont Bálint ad Ádámnak $8$ bélyeget, akkor Ádámnak **háromszor annyi** bélyege lesz, mint Bálintnak. Hány bélyege van most a két fiúnak?`,
    steps: [
      {
        text: `**Első mondat:** $8$ bélyeg átadása kiegyenlíti a különbséget, tehát a különbség a duplája: Ádámnak $2 \\cdot 8 = 16$-tal több bélyege van.`,
      },
      {
        text: `**Második mondat:** ha Bálint ad $8$-at, a különbség $2 \\cdot 8 = 16$-tal **nő**: $16 + 16 = 32$. Ekkor Ádám $3$ rész, Bálint $1$ rész, a különbség $2$ rész:
$$
2\\text{ rész} = 32 \\implies 1\\text{ rész} = 16.
$$
Az átadás **után** Bálintnak $16$, Ádámnak $48$ bélyege van.`,
        figure: (
          <TapeDiagram
            unit={60}
            labelWidth={70}
            rows={[
              { label: 'Bálint', segs: [{ w: 1, text: '?' }] },
              { label: 'Ádám', segs: [{ w: 1, text: '?' }, { w: 1, tone: 'extra' }, { w: 1, tone: 'extra' }] },
            ]}
            braces={[{ row: 1, from: 1, to: 3, text: '32', side: 'bottom' }]}
          />
        ),
      },
      {
        text: `Lépjünk vissza az átadás **előtti** állapotra: Bálint $16 + 8 = 24$, Ádám $48 - 8 = 40$ bélyeggel rendelkezett.
**Ellenőrzés:** ha Ádám ad $8$-at: $32$ és $32$ ✓; ha Bálint ad $8$-at: $48$ és $16$, és $48 = 3 \\cdot 16$ ✓.`,
      },
    ],
    answer: `Ádámnak $40$, Bálintnak $24$ bélyege van.`,
  },
  {
    type: 'example',
    title: 'Felszorzásos kiküszöbölés és háromszereplős életkor',
    difficulty: 3,
    basedOn: 'Összehasonlító táblázat és egyik ismeretlen kiejtése',
    levels: NYOLCADIK,
    problem: `a) Egy múzeumi csoport **$4$ felnőttjegyet** és **$6$ diákjegyet** vett **$13\\,400\\text{ Ft}$-ért**. Egy másik csoport **$2$ felnőttjegyet** és **$5$ diákjegyet** vett **$8\\,900\\text{ Ft}$-ért**. Mennyibe kerül egy felnőttjegy és egy diákjegy?
b) Egy $4$ fős családban az életkorok összege $3$ évvel ezelőtt **$92$ év** volt. Hány év múlva (mostantól számítva) lesz az életkoruk összege **$124$ év**?`,
    steps: [
      {
        text: `**a)** Írjuk egymás alá a két vásárlást, és **duplázzuk meg** a második csoportot, hogy a felnőttjegyek száma mindkét sorban $4$ legyen:
- első csoport: $4$ felnőtt $+ 6$ diák $= 13\\,400\\text{ Ft}$
- a második csoport duplája: $4$ felnőtt $+ 10$ diák $= 17\\,800\\text{ Ft}$`,
        figure: (
          <ShoppingComparisonCard
            row1Label="1. csoport:"
            row1Items={[{ label: '4 felnőtt' }, { label: '6 diák' }]}
            row1Total="13 400 Ft"
            row2Label="2. duplán:"
            row2Items={[{ label: '4 felnőtt' }, { label: '10 diák', highlight: true }]}
            row2Total="17 800 Ft"
            diffSummary="Különbség: 4 diákjegy = 17 800 − 13 400 = 4400 Ft"
          />
        ),
      },
      {
        text: `A különbség pontosan $10 - 6 = \\mathbf{4}$ diákjegy ára:
$$
17\\,800 - 13\\,400 = 4\\,400\\text{ Ft} \\implies 1\\text{ diákjegy} = 4\\,400 : 4 = \\mathbf{1\\,100\\text{ Ft}}.
$$
A második csoportból ($2$ felnőtt $+ 5$ diák $= 8\\,900\\text{ Ft}$):
$2\\text{ felnőttjegy} = 8\\,900 - 5 \\cdot 1\\,100 = 8\\,900 - 5\\,500 = 3\\,400\\text{ Ft} \\implies 1\\text{ felnőttjegy} = \\mathbf{1\\,700\\text{ Ft}}$.
*(Ellenőrzés: $4 \\cdot 1700 + 6 \\cdot 1100 = 6800 + 6600 = 13\\,400$ Ft. ✓)*`,
      },
      {
        text: `**b)** Most az életkorok összege $3$ év alatt $4 \\cdot 3 = 12$ évvel nőtt a $3$ évvel ezelőtti állapothoz képest:
$$
\\text{Mostani összeg} = 92 + 12 = 104\\text{ év}.
$$
A célig ($124$ év) hátralévő növekedés: $124 - 104 = 20$ év.
Mivel $4$ emberről van szó, ez $20 : 4 = \\mathbf{5\\text{ év múlva}}$ következik be!`,
      },
    ],
    answer: `a) A felnőttjegy $1\\,700\\text{ Ft}$, a diákjegy $1\\,100\\text{ Ft}$; b) mostantól $5$ év múlva.`,
  },
  {
    type: 'example',
    title: 'Következtetés vagy egyenlet? Összehasonlító elemzés',
    difficulty: 3,
    basedOn: 'Következtetés vagy egyenlet? Stratégiai döntés',
    levels: NYOLCADIK,
    problem: `Döntsd el mindkét feladatról, melyik módszerrel gyorsabb, és oldd meg őket!
a) Peti $24$ évvel fiatalabb az édesanyjánál. Hány éves lesz Peti akkor, amikor az édesanyja pontosan **$4$-szer annyi idős** lesz, mint ő?
b) Egy könyvtárban a polcon lévő könyvek $\\frac{1}{3}$-a regény, a **maradék** $\\frac{1}{4}$-e verseskötet, a többi $30$ könyv pedig ismeretterjesztő. Hány könyv van a polcon?`,
    steps: [
      {
        text: `**a) Gyorsabb az állandó korkülönbséggel (következtetés)!**
A korkülönbség mindig $24$ év. Amikor Anya $4$ rész idős és Peti $1$ rész idős, a különbségük $4 - 1 = \\mathbf{3\\text{ rész}}$.
Tehát $3\\text{ rész} = 24\\text{ év} \\implies 1\\text{ rész} = 24 : 3 = \\mathbf{8\\text{ év}}$.
Ekkor Peti $8$ éves, Anya $32$ éves ($32 - 8 = 24$ és $32 = 4 \\cdot 8$). ✓`,
      },
      {
        text: `**b) Tiszta törtrészek + maradék: egyenlettel (4.7) vagy visszafelé ágrajzzal (1.6 / 2.6)!**
Ha $x$ az összes könyv, akkor $\\frac{1}{3}x$ regény után $\\frac{2}{3}x$ marad. Ennek $\\frac{1}{4}$-e verseskötet, így a **maradék $\\frac{3}{4}$-e** az ismeretterjesztő:
$$
\\frac{3}{4} \\cdot \\frac{2}{3} x = 30 \\implies \\frac{1}{2}x = 30 \\implies x = \\mathbf{60}.
$$
*(Visszafelé következtetéssel is szép: a $30$ könyv $\\frac{3}{4}$-e az első maradéknak, így az első maradék $40$, ami az egész $\\frac{2}{3}$-a → az egész $60$!)*`,
      },
    ],
    answer: `a) Következtetéssel gyorsabb: Peti $8$ éves lesz; b) $60$ könyv van a polcon.`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák feladatmegoldás közben' },
  {
    type: 'mistake',
    title: 'A „legfeljebb hány darab” kérdést felfelé kerekíti',
    levels: NEGYEDIK,
    wrong: `„$1000 : 300 = 3$, maradék $100$. Akkor $4$ füzetet vehet, mert a maradékkal együtt $4$-re jön ki.”`,
    why: `A maradék $100$ Ft **kevesebb**, mint egy füzet ára ($300$ Ft), ezért abból **nem** vehető még egy füzet!`,
    right: `Vásárlásnál a „legfeljebb hány db” kérdésre a válasz mindig csak a **teljes hányados** ($3$ füzet), a $100$ Ft pedig megmarad.`,
  },
  {
    type: 'mistake',
    title: 'Csere-feladatnál rossz különbséggel oszt',
    levels: FELSO,
    wrong: `„$1$ tallér $= 5$ peták. Ha $40$ peták hiányzik, akkor $40 : 5 = 8$ tallér van.”`,
    why: `Ha egy $1$-petákost kicserélünk egy $5$-petákos tallérra, az érték **nem $5$-tel**, hanem csak $5 - 1 = \\mathbf{4}$ petákkal nő (mert az $1$ petákot odaadtuk cserébe)!`,
    right: `Mindig a **két érték különbségével** oszd el az eltérést: $40 : (5 - 1) = 40 : 4 = 10$ tallér.`,
  },
  {
    type: 'mistake',
    title: 'Életkorok összegénél csak egyszer számolja az eltelt éveket',
    wrong: `„Három barát életkorának összege most $36$ év. $5$ év múlva $36 + 5 = 41$ év lesz.”`,
    why: `Mind a **három** barát öregszik $5$ évet!`,
    right: `Három főnél az összeg $3 \\cdot 5 = 15$ évvel nő: $36 + 15 = \\mathbf{51}$ év lesz.`,
  },
  {
    type: 'mistake',
    title: 'Gyűjtögetésnél lefelé kerekít',
    levels: NEGYEDIK,
    wrong: `„Flórának még $2850$ Ft kell, hetente $450$ Ft-ot tesz félre. $2850 : 450 = 6$, maradék $150$, tehát $6$ hét múlva megveheti a játékot.”`,
    why: `$6$ hét alatt csak $6 \\cdot 450 = 2700$ Ft gyűlik össze, ami még $150$ Ft-tal kevesebb a szükségesnél. A maradék itt azt jelenti, hogy **még hiányzik** pénz.`,
    right: `Kell még egy hét: $7$ hét alatt $7 \\cdot 450 = 3150$ Ft gyűlik össze, ez már elég.`,
  },
  {
    type: 'mistake',
    title: 'Nem arra válaszol, amit kérdeznek',
    levels: FELSO,
    wrong: `„Hány év múlva lesz nagyapa háromszor annyi idős, mint Zente? $1$ rész $= 26$, tehát a válasz: $26$ év múlva.”`,
    why: `A $26$ Zente **életkora** abban az időpontban, nem az eltelt idő. A kérdés azt kérdezi, **mennyi idő telik el** addig.`,
    right: `Zente most $14$ éves, tehát $26 - 14 = 12$ év múlva. Mindig olvasd vissza a kérdést, mielőtt leírod a választ!`,
  },
  {
    type: 'tip',
    title: 'Az ellenőrzés fél perc, és teljes pontot ment!',
    body: `Minden következtetéses feladat végén tedd fel magadnak ezt a **3 ellenőrző kérdést**:
1. **A darabszám / személyszám stimmel?** (Pl. $10$ tallér $+ 8$ peták $= 18$ érme ✓.)
2. **Az összeg / érték stimmel?** (Pl. $10 \\cdot 5 + 8 \\cdot 1 = 58$ peták ✓.)
3. **Pontosan arra válaszoltam, amit a kérdés kérdezett?** (Pl. a **visszajárót** kérdezték vagy a **fizetett összeget**? A **mostani** vagy a **jövőbeli** életkort? A **tallérok** vagy a **petákok** számát?)`,
  },

  // ── Így jöhet a felvételin ─────────────────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Vásárlás, legfeljebb hány darab és életkor (4. osztályos felvételi)',
    points: 5,
    levels: NEGYEDIK,
    problem: `a) Dávid **$3000\\text{ Ft}$-tal** ment a könyvesboltba. Megvett egy **$1150\\text{ Ft}$-os** mesekönyvet, a maradék pénzből pedig minél több **$420\\text{ Ft}$-os** képeslapot szeretne venni. **Legfeljebb hány** képeslapot tud venni, és mennyi pénze marad?
b) Dávid most **$9$ éves**, nővére, Anna pedig **$15$ éves**. Hány éves lesz Anna akkor, amikor Dávid **$14$ éves** lesz?`,
    steps: [
      {
        text: `**a)** Vonjuk le a mesekönyv árát Dávid pénzéből:
$$
3000 - 1150 = 1850\\text{ Ft marad.}
$$
Nézzük meg, hány $420\\text{ Ft}$-os képeslap fér bele $1850\\text{ Ft}$-ba:
- $4 \\cdot 420 = 1680\\text{ Ft}$ (belefér!);
- $5 \\cdot 420 = 2100\\text{ Ft}$ (ez már túl sok).
Tehát legfeljebb **$4$ képeslapot** vehet, és marad $1850 - 1680 = \\mathbf{170\\text{ Ft}}$-ja.`,
      },
      {
        text: `**b)** A korkülönbségük állandó: $15 - 9 = 6$ év (Anna mindig $6$ évvel idősebb Dávidnál).
Amikor Dávid $14$ éves lesz, Anna $14 + 6 = \\mathbf{20\\text{ éves}}$ lesz.
*(Másik út: Dávid $14 - 9 = 5$ év múlva lesz $14$ éves, addig Anna is $5$ évet öregszik: $15 + 5 = 20$ éves. ✓)*`,
      },
    ],
    answer: `a) Legfeljebb $4$ képeslapot tud venni, és $170\\text{ Ft}$-ja marad; b) Anna $20$ éves lesz.`,
    scoring: [
      `a) 2 pont: 1 pont a $3000 - 1150 = 1850$ Ft kiszámításáért; 1 pont a helyes darabszámért ($4$ képeslap).`,
      `a) (maradék) 1 pont: a maradék pénz ($170$ Ft) helyes kiszámításáért.`,
      `b) 2 pont: 1 pont a helyes gondolatmenetért (állandó $6$ év különbség vagy $+5$ év eltelte), 1 pont a helyes válaszért ($20$ év).`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Pénzváltás és többlépéses vásárlás (6. osztályos felvételi)',
    points: 5,
    levels: HATODIK,
    problem: `a) Aprajafalván $1\\text{ arany} = 4\\text{ ezüst}$ és $1\\text{ ezüst} = 5\\text{ réz}$. Hókuszpóknak egy zsákban **$16$ darab** érméje van, kizárólag **ezüstök** és **rezek**, összesen **$52$ réz** értékben. Hány darab **ezüst** és hány darab **réz** van a zsákban?
b) Törpilla $3$ egyforma korsó szörpért és $1$ kosár eperért együtt **$2750\\text{ Ft}$-ot** fizetett. Az eper **$350\\text{ Ft}$-tal drágább**, mint egy korsó szörp. Mennyibe kerül egy korsó szörp?`,
    steps: [
      {
        text: `**a)** Ha mind a $16$ érme réz lenne, az összérték $16 \\cdot 1 = 16$ réz lenne.
A valódi összérték $52$ réz, tehát $52 - 16 = 36$ réz hiányzik.
Egy réz kicserélése ezüstre $5 - 1 = 4$ rézzel növeli az értéket, így az ezüstök száma:
$$
36 : 4 = \\mathbf{9\\text{ ezüst}},
$$
a rezek száma pedig $16 - 9 = \\mathbf{7\\text{ réz}}$.
*(Ellenőrzés: $9 \\cdot 5 + 7 = 45 + 7 = 52$ réz, és $9 + 7 = 16$ db. ✓)*`,
      },
      {
        text: `**b)** Ha a kosár eper helyett is egy korsó szörpöt vett volna, $350\\text{ Ft}$-tal kevesebbet fizetett volna:
$$
2750 - 350 = 2400\\text{ Ft}.
$$
Ez pontosan $3 + 1 = 4$ korsó szörp ára, tehát $1$ korsó szörp ára:
$$
2400 : 4 = \\mathbf{600\\text{ Ft}}.
$$
*(Ellenőrzés: az eper $600 + 350 = 950$ Ft; $3 \\cdot 600 + 950 = 1800 + 950 = 2750$ Ft. ✓)*`,
      },
    ],
    answer: `a) $9$ ezüst és $7$ réz; b) egy korsó szörp $600\\text{ Ft}$.`,
    scoring: [
      `a) 2 pont: 1 pont a helyes cserés gondolatmenetért (vagy táblázatos ellenőrzésért), 1 pont a helyes darabszámokért ($9$ ezüst, $7$ réz).`,
      `b) 3 pont: 1 pont a $350$ Ft levonásáért ($2400$ Ft), 1 pont a $4$-gyel való osztásért, 1 pont a helyes válaszért ($600$ Ft) ellenőrzéssel.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Vásárlási táblázat és életkorok (8. osztályos felvételi)',
    points: 6,
    levels: NYOLCADIK,
    problem: `a) Egy pékségben Kata **$2$ kakaós csigát** és **$3$ túrós batyut** vásárolt **$1910\\text{ Ft}$-ért**. Misi **$4$ kakaós csigát** és **$5$ túrós batyut** vásárolt ugyanitt **$3450\\text{ Ft}$-ért**. Mennyibe kerül egy kakaós csiga, és mennyibe egy túrós batyu? *(Írd le a számolás menetét!)*
b) Egy anya és két gyermeke életkorának összege ma **$58$ év**. Hány évvel ezelőtt volt hármójuk életkorának összege **$40$ év**?`,
    steps: [
      {
        text: `**a)** Duplázzuk meg Kata vásárlását, hogy mindkét sorban $4$ kakaós csiga szerepeljen:
- Kata vásárlásának duplája: $4$ kakaós csiga $+ 6$ túrós batyu $= 2 \\cdot 1910 = 3820\\text{ Ft}$.
- Misi vásárlása: $4$ kakaós csiga $+ 5$ túrós batyu $= 3450\\text{ Ft}$.
A különbség pontosan **$1$ túrós batyu** ára:
$$
3820 - 3450 = \\mathbf{370\\text{ Ft}}.
$$
Kata vásárlásából $2$ kakaós csiga ára: $1910 - 3 \\cdot 370 = 1910 - 1110 = 800\\text{ Ft}$, tehát $1$ kakaós csiga ára:
$$
800 : 2 = \\mathbf{400\\text{ Ft}}.
$$
*(Ellenőrzés Misinél: $4 \\cdot 400 + 5 \\cdot 370 = 1600 + 1850 = 3450$ Ft. ✓)*`,
      },
      {
        text: `**b)** A három ember életkorának összege $58 - 40 = 18$ évvel volt kisebb korábban.
Mivel **$3$ emberről** van szó, évente összesen $3$ évvel változik az összegük:
$$
18 : 3 = \\mathbf{6\\text{ évvel ezelőtt}}.
$$
*(Ellenőrzés: ha mindenki $6$ évvel fiatalabb volt, az összegük $58 - 3 \\cdot 6 = 58 - 18 = 40$ év. ✓)*`,
      },
    ],
    answer: `a) Egy kakaós csiga $400\\text{ Ft}$, egy túrós batyu $370\\text{ Ft}$; b) $6$ évvel ezelőtt.`,
    scoring: [
      `a) 3 pont: 1 pont Kata vásárlásának duplázásáért (vagy ekvivalens kiküszöbölésért), 1 pont a túrós batyu áráért ($370$ Ft), 1 pont a kakaós csiga áráért ($400$ Ft).`,
      `b) 3 pont: 1 pont a különbség ($18$ év) kiszámításáért, 1 pont a $3$-mal való osztás felismeréséért ($3$ fő), 1 pont a helyes válaszért ($6$ évvel ezelőtt).`,
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: `Ha szeretnéd átismételni a módszereket (maradékos osztás, csere-módszer, táblázatos kiküszöbölés), térj vissza a Tananyag fülre.`,
  },
];
