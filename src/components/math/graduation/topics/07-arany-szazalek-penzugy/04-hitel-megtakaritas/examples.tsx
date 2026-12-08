import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  AmortizationTableViz,
  AnnuityBalance,
  SavingsTimeline,
  TermImpactChart,
  ThmBreakdown,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 7.4 Megtakarítás, hitel, törlesztés – KIDOLGOZOTT FELADATOK.
 * A `basedOn` mezők a Tananyag (theory.tsx) szakaszcímeit hivatkozzák PONTOSAN.
 */
export const hitelMegtakaritasExamples: GradLessonBlock[] = [
  // ── Alapfeladatok ──────────────────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Befizetések kamatozása mint mértani sorozat',
    difficulty: 1,
    basedOn: 'Miért kell mértani sorozat a pénzügyekhez?',
    levels: KOZEP,
    problem: `Dóra 5 éven át minden év január 1-jén $100\\,000$ Ft-ot helyez el egy évi 6%-os kamatos kamatot fizető számlán.
a) Írd fel az egyes befizetések értékét az 5. év végén!
b) Mennyi pénze lesz összesen az 5. év végén, és ebből mennyi a kamatnyereség? (Forintra kerekítve.)`,
    steps: [
      {
        text: `**a)** A kamattényező $q = 1{,}06$. Az 1. befizetés 5 évig, a 2. négy évig, …, az 5. egy évig kamatozik:
$$
100\\,000 \\cdot 1{,}06^5,\\quad 100\\,000 \\cdot 1{,}06^4,\\quad 100\\,000 \\cdot 1{,}06^3,\\quad 100\\,000 \\cdot 1{,}06^2,\\quad 100\\,000 \\cdot 1{,}06^1.
$$`,
      },
      {
        text: `**b)** Ez egy $a_1 = 100\\,000 \\cdot 1{,}06 = 106\\,000$ első tagú, $q = 1{,}06$ hányadosú, 5 tagú mértani sorozat összege:
$$
S_5 = 100\\,000 \\cdot 1{,}06 \\cdot \\frac{1{,}06^5 - 1}{0{,}06} \\approx 597\\,532 \\text{ Ft}.
$$
A saját befizetés $5 \\cdot 100\\,000 = 500\\,000$ Ft, így a kamatnyereség kb. $97\\,532$ Ft.`,
      },
    ],
    answer: `a) $100\\,000 \\cdot 1{,}06^k$ ($k = 1, 2, 3, 4, 5$); b) kb. $597\\,532$ Ft, a kamatnyereség kb. $97\\,532$ Ft.`,
  },
  {
    type: 'example',
    title: 'Nyolcéves év eleji gyűjtőjáradék',
    difficulty: 1,
    basedOn: 'Rendszeres megtakarítás: év eleji befizetés',
    problem: `Bence 8 éven át minden év elején $150\\,000$ Ft-ot tesz félre évi 5%-os kamatos kamatra. Mennyi pénz gyűlik össze a 8. év végére, és hány százaléka ennek a kamat?`,
    steps: [
      { text: `Adatok: $x = 150\\,000$ Ft, $q = 1{,}05$, $n = 8$, év eleji befizetés.` },
      {
        text: `Az év eleji gyűjtőjáradék képletével:
$$
S_8 = 150\\,000 \\cdot 1{,}05 \\cdot \\frac{1{,}05^8 - 1}{0{,}05} = 157\\,500 \\cdot \\frac{0{,}47745544}{0{,}05} \\approx 1\\,503\\,985 \\text{ Ft}.
$$`,
      },
      {
        text: `Összes befizetés: $8 \\cdot 150\\,000 = 1\\,200\\,000$ Ft. A kamat: $1\\,503\\,985 - 1\\,200\\,000 = 303\\,985$ Ft. Ennek aránya a végösszegben: $\\frac{303\\,985}{1\\,503\\,985} \\approx 0{,}2021$, azaz kb. $20{,}2\\%$.`,
      },
    ],
    answer: `Kb. $1\\,503\\,985$ Ft gyűlik össze, ennek kb. $20{,}2\\%$-a ($303\\,985$ Ft) a kamat.`,
  },
  {
    type: 'example',
    title: 'Év végi és év eleji befizetés összehasonlítása',
    difficulty: 1,
    basedOn: 'Év végi befizetés és a két képlet összehasonlítása',
    problem: `Két testvér 6 éven át évi $200\\,000$ Ft-ot takarít meg évi 4%-os kamatra. Eszter minden év **végén**, Gábor minden év **elején** fizet be. Mennyi pénzük lesz a 6. év végén, és mennyi a különbség?`,
    figure: <SavingsTimeline />,
    steps: [
      {
        text: `**Eszter (év végi befizetés):** az utolsó befizetés 0 évig kamatozik:
$$
S_{\\text{vege}} = 200\\,000 \\cdot \\frac{1{,}04^6 - 1}{0{,}04} \\approx 1\\,326\\,595 \\text{ Ft}.
$$`,
      },
      {
        text: `**Gábor (év eleji befizetés):** minden befizetése 1 évvel tovább kamatozik, így pontosan $1{,}04$-szerese Eszterének:
$$
S_{\\text{eleje}} = S_{\\text{vege}} \\cdot 1{,}04 \\approx 1\\,379\\,659 \\text{ Ft}.
$$`,
      },
      { text: `A különbség: $1\\,379\\,659 - 1\\,326\\,595 = 53\\,064$ Ft (pontosan Eszter egyenlegének 4%-a!).` },
    ],
    answer: `Eszternek kb. $1\\,326\\,595$ Ft, Gábornak kb. $1\\,379\\,659$ Ft; a különbség kb. $53\\,064$ Ft Gábor javára.`,
  },

  // ── Közepes feladatok ──────────────────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Havi megtakarítás és célösszeghez szükséges havi részlet',
    difficulty: 2,
    basedOn: 'Havi befizetés, befizetendő összeg és futamidő keresése',
    problem: `Egy számla évi 6%-os névleges kamatot fizet havi tőkésítéssel.
a) Mennyi gyűlik össze 4 év alatt, ha minden hónap elején $30\\,000$ Ft-ot fizetünk be?
b) Mennyit kellene havonta (a hónap elején) befizetnünk, hogy 4 év végére pontosan $2\\,000\\,000$ Ft gyűljön össze?`,
    steps: [
      { text: `Havi tőkésítésnél $q_{\\text{ho}} = 1 + \\frac{6}{1200} = 1{,}005$, a hónapok száma $n = 4 \\cdot 12 = 48$.` },
      {
        text: `**a)** Hónap eleji befizetéssel:
$$
S_{48} = 30\\,000 \\cdot 1{,}005 \\cdot \\frac{1{,}005^{48} - 1}{0{,}005} \\approx 1\\,631\\,050 \\text{ Ft}.
$$`,
      },
      {
        text: `**b)** Most $S_{48} = 2\\,000\\,000$ Ft adott, és $x$-et keressük:
$$
x = \\frac{2\\,000\\,000 \\cdot 0{,}005}{1{,}005 \\cdot (1{,}005^{48} - 1)} = \\frac{10\\,000}{1{,}005 \\cdot 0{,}27048916} \\approx 36\\,786 \\text{ Ft}.
$$`,
      },
    ],
    answer: `a) kb. $1\\,631\\,050$ Ft; b) kb. $36\\,786$ Ft havonta.`,
  },
  {
    type: 'example',
    title: 'Ötéves annuitásos hitel törlesztőrészlete',
    difficulty: 2,
    basedOn: 'Annuitásos hitel és a törlesztőrészlet képlete',
    problem: `Egy vállalkozó $4\\,000\\,000$ Ft hitelt vesz fel 5 évre, évi 8%-os kamatra. A hitelt 5 egyenlő éves törlesztőrészlettel (minden év végén) fizeti vissza. Mennyi az éves törlesztőrészlet és mennyi az összes kamatköltség?`,
    figure: <AnnuityBalance />,
    steps: [
      { text: `Adatok: $H = 4\\,000\\,000$ Ft, $q = 1{,}08$, $n = 5$. Az annuitásos egyensúly: $H \\cdot q^5 = T \\cdot \\frac{q^5 - 1}{q - 1}$.` },
      {
        text: `Kifejezve $T$-t:
$$
T = 4\\,000\\,000 \\cdot 1{,}08^5 \\cdot \\frac{0{,}08}{1{,}08^5 - 1} = 4\\,000\\,000 \\cdot \\frac{1{,}469328 \\cdot 0{,}08}{0{,}469328} \\approx 1\\,001\\,826 \\text{ Ft}.
$$`,
      },
      {
        text: `Összes visszafizetés: $5 \\cdot 1\\,001\\,826 = 5\\,009\\,130$ Ft (pontos $T$-vel $5\\,009\\,129$ Ft). A teljes kamatköltség: $5\\,009\\,129 - 4\\,000\\,000 = 1\\,009\\,129$ Ft.`,
      },
    ],
    answer: `Az éves törlesztőrészlet kb. $1\\,001\\,826$ Ft, az összes kamatköltség kb. $1\\,009\\,129$ Ft.`,
  },
  {
    type: 'example',
    title: 'Öt év vagy tíz év? A futamidő hatása',
    difficulty: 2,
    basedOn: 'A futamidő és a kamatláb hatása a hitelre',
    problem: `Egy család $6\\,000\\,000$ Ft-os, évi 6%-os kamatozású (havi $0{,}5\\%$-os) lakáscélú hitelt venne fel, de nem tudja, 5 évre (60 hónap) vagy 10 évre (120 hónap) kérje. Számold ki mindkét esetben a havi törlesztőrészletet és a teljes kamatköltséget!`,
    figure: <TermImpactChart />,
    steps: [
      { text: `Havi kamattényező: $q_{\\text{ho}} = 1{,}005$.` },
      {
        text: `**5 év ($n = 60$):**
$$
T_{60} = 6\\,000\\,000 \\cdot 1{,}005^{60} \\cdot \\frac{0{,}005}{1{,}005^{60} - 1} \\approx 115\\,997 \\text{ Ft/hó}.
$$
Összes visszafizetés: $60 \\cdot T_{60} \\approx 6\\,959\\,809$ Ft, teljes kamat: kb. $959\\,809$ Ft.`,
      },
      {
        text: `**10 év ($n = 120$):**
$$
T_{120} = 6\\,000\\,000 \\cdot 1{,}005^{120} \\cdot \\frac{0{,}005}{1{,}005^{120} - 1} \\approx 66\\,612 \\text{ Ft/hó}.
$$
Összes visszafizetés: $120 \\cdot T_{120} \\approx 7\\,993\\,476$ Ft, teljes kamat: kb. $1\\,993\\,476$ Ft.`,
      },
      { text: `**Következtetés:** a 10 éves futamidővel havi kb. $49\\,385$ Ft-tal kisebb a teher, de több mint **kétszer annyi** (+$1\\,033\\,667$ Ft) kamatot fizet a család.` },
    ],
    answer: `5 évre: kb. $115\\,997$ Ft/hó (kamat: $959\\,809$ Ft); 10 évre: kb. $66\\,612$ Ft/hó (kamat: $1\\,993\\,476$ Ft).`,
  },
  {
    type: 'example',
    title: 'Devizahitel árfolyamkockázata és reálhozam',
    difficulty: 2,
    basedOn: 'Befektetési és hitelfelvételi lehetőségek, kockázatok',
    problem: `a) Valaki $10\\,000$ eurós hitelt vesz fel 5 évre, évi 5%-os kamatra, évente egyenlő euró-törlesztőrészlettel. A felvételkor $1\\text{ EUR} = 380$ Ft, de a 2. évre $420$ Ft-ra emelkedik az árfolyam. Mennyivel nő meg a forintban fizetendő éves törlesztőrészlet?
b) Egy állampapír évi 7% kamatot fizet, miközben az éves infláció 4%. Mennyi a pontos éves reálhozam?`,
    steps: [
      {
        text: `**a)** Az euróban számolt éves törlesztő:
$$
T_{\\text{EUR}} = 10\\,000 \\cdot 1{,}05^5 \\cdot \\frac{0{,}05}{1{,}05^5 - 1} \\approx 2309{,}75 \\text{ EUR}.
$$
$380$ Ft-os árfolyamon ez kb. $877\\,704$ Ft, $420$ Ft-os árfolyamon viszont kb. $970\\,094$ Ft — vagyis évente kb. $92\\,390$ Ft-tal (+$10{,}5\\%$-kal) drágul a törlesztés pusztán az árfolyamváltozás miatt.`,
      },
      {
        text: `**b)** A pontos reálhozam:
$$
r_{\\text{real}} = \\frac{1{,}07}{1{,}04} - 1 \\approx 0{,}02885, \\quad \\text{azaz kb. } 2{,}88\\%.
$$
(A közelítő $7\\% - 4\\% = 3\\%$ enyhén felülbecsüli a valódi vásárlóerő-növekedést.)`,
      },
    ],
    answer: `a) kb. $92\\,390$ Ft-tal nő évente ($877\\,704$ Ft-ról $970\\,094$ Ft-ra); b) kb. $2{,}88\\%$.`,
  },

  // ── Emelt szintű feladatok ─────────────────────────────────
  { type: 'section', title: 'Emelt szintű feladatok', levels: EMELT },
  {
    type: 'example',
    title: 'Maximális hitelösszeg és futamidő keresése',
    difficulty: 3,
    basedOn: 'Az annuitásos hitelképlet levezetése és átrendezése',
    levels: EMELT,
    problem: `Egy bank évi 6%-os kamatra (havi $0{,}5\\%$) kínál lakáshitelt.
a) Legfeljebb mekkora hitelt vehet fel az a család, amely 10 éven át (120 hónap) legfeljebb havi $120\\,000$ Ft-ot tud törleszteni?
b) Ha mégis $15\\,000\\,000$ Ft-ot vesznek fel és havi $150\\,000$ Ft-ot fizetnek, legalább hány hónapra lesz szükségük a visszafizetéshez?`,
    steps: [
      {
        text: `**a)** A hitelösszegre rendezett képlettel ($q = 1{,}005$, $n = 120$):
$$
H = T \\cdot \\frac{1 - q^{-n}}{q - 1} = 120\\,000 \\cdot \\frac{1 - 1{,}005^{-120}}{0{,}005} \\approx 10\\,808\\,814 \\text{ Ft}.
$$`,
      },
      {
        text: `**b)** A futamidő képletével ($H = 15\\,000\\,000$, $T = 150\\,000$, az 1. havi kamat $15\\,000\\,000 \\cdot 0{,}005 = 75\\,000 < 150\\,000$, tehát törleszthető):
$$
q^n = \\frac{T}{T - H(q - 1)} = \\frac{150\\,000}{150\\,000 - 75\\,000} = 2 \\;\\Rightarrow\\; n = \\frac{\\lg 2}{\\lg 1{,}005} \\approx 138{,}98.
$$
Tehát legalább $139$ hónapra (11 év 7 hónapra) van szükség.`,
      },
    ],
    answer: `a) legfeljebb kb. $10\\,808\\,814$ Ft; b) legalább 139 hónapra.`,
  },
  {
    type: 'example',
    title: 'Törlesztési terv és részleges előtörlesztés',
    difficulty: 3,
    basedOn: 'Törlesztési terv és előtörlesztés',
    levels: EMELT,
    problem: `Egy $2\\,000\\,000$ Ft-os, évi 8%-os kamatozású hitelt 4 egyenlő éves törlesztőrészlettel fizetünk vissza.
a) Készítsd el a teljes 4 éves törlesztési tervet (forintra kerekítve)!
b) Ha a 2. év végén $400\\,000$ Ft-ot díjmentesen előtörlesztünk, mennyire csökken a hátralévő 2 év törlesztőrészlete, és mennyi tiszta kamatot spórolunk meg?`,
    figure: <AmortizationTableViz />,
    steps: [
      {
        text: `**a)** Az éves törlesztőrészlet: $T = 2\\,000\\,000 \\cdot 1{,}08^4 \\cdot \\frac{0{,}08}{1{,}08^4 - 1} \\approx 603\\,842$ Ft. A törlesztési terv sorai ($K_k = 0{,}08 \\cdot H_{k-1}$, $A_k = T - K_k$, $H_k = H_{k-1} - A_k$):

| Év | Nyitó tartozás | Kamat (8%) | Tőketörlesztés | Záró tartozás |
|---|---|---|---|---|
| 1. | $2\\,000\\,000$ Ft | $160\\,000$ Ft | $443\\,842$ Ft | $1\\,556\\,158$ Ft |
| 2. | $1\\,556\\,158$ Ft | $124\\,493$ Ft | $479\\,349$ Ft | $1\\,076\\,809$ Ft |
| 3. | $1\\,076\\,809$ Ft | $86\\,145$ Ft | $517\\,697$ Ft | $559\\,113$ Ft |
| 4. | $559\\,113$ Ft | $44\\,729$ Ft | $559\\,113$ Ft | $0$ Ft |`,
      },
      {
        text: `**b)** A 2. év végi $1\\,076\\,809$ Ft-ból $400\\,000$ Ft előtörlesztése után $676\\,809$ Ft marad. Erre a hátralévő 2 év törlesztőrészlete:
$$
T' = 676\\,809 \\cdot 1{,}08^2 \\cdot \\frac{0{,}08}{1{,}08^2 - 1} \\approx 379\\,534 \\text{ Ft}.
$$
Az eredeti hátralévő kifizetés $2 \\cdot 603\\,842 = 1\\,207\\,683$ Ft lett volna; most $400\\,000 + 2 \\cdot 379\\,534 = 1\\,159\\,068$ Ft-ot fizetünk ki, tehát kb. $48\\,615$ Ft kamatot spórolunk meg.`,
      },
    ],
    answer: `a) $T \\approx 603\\,842$ Ft, a fenti táblázat szerint; b) $T' \\approx 379\\,534$ Ft, megtakarított kamat kb. $48\\,615$ Ft.`,
  },
  {
    type: 'example',
    title: 'Két banki ajánlat THM-jellegű összehasonlítása',
    difficulty: 3,
    basedOn: 'THM és két hitelajánlat valódi összehasonlítása',
    levels: EMELT,
    problem: `Egy $5\\,000\\,000$ Ft-os, 5 éves (60 hónapos) személyi kölcsönre két ajánlat érkezett:
- **„A” bank:** évi 6%-os kamat (havi $0{,}5\\%$), de $2\\%$-os egyszeri folyósítási díj ($100\\,000$ Ft) és havi $2500$ Ft kezelési költség.
- **„B” bank:** évi $7{,}2\\%$-os kamat (havi $0{,}6\\%$), $0$ Ft folyósítási és kezelési díj.
Melyik ajánlat összköltsége alacsonyabb, és mennyivel?`,
    figure: <ThmBreakdown />,
    steps: [
      {
        text: `**„A” bank:** $q_A = 1{,}005$, $n = 60$:
$$
T_A = 5\\,000\\,000 \\cdot 1{,}005^{60} \\cdot \\frac{0{,}005}{1{,}005^{60} - 1} \\approx 96\\,664 \\text{ Ft/hó}.
$$
Teljes visszafizetés a díjakkal együtt: $60 \\cdot 96\\,664 + 100\\,000 + 60 \\cdot 2500 \\approx 6\\,049\\,840$ Ft.`,
      },
      {
        text: `**„B” bank:** $q_B = 1{,}006$, $n = 60$:
$$
T_B = 5\\,000\\,000 \\cdot 1{,}006^{60} \\cdot \\frac{0{,}006}{1{,}006^{60} - 1} \\approx 99\\,478 \\text{ Ft/hó}.
$$
Teljes visszafizetés (díjak nincsenek): $60 \\cdot T_B \\approx 5\\,968\\,708$ Ft.`,
      },
      { text: `A „B” bank összköltsége kb. $6\\,049\\,840 - 5\\,968\\,708 = 81\\,132$ Ft-tal alacsonyabb, pedig a névleges kamata $1{,}2$ százalékponttal magasabb volt!` },
    ],
    answer: `A „B” bank kedvezőbb, kb. $81\\,132$ Ft-tal kevesebbet kell visszafizetni összesen.`,
  },
  {
    type: 'example',
    title: 'Induló tőke és rendszeres befizetés együtt',
    difficulty: 3,
    basedOn: 'Megtakarítás és egyszeri induló tőke együtt',
    levels: EMELT,
    problem: `Márk $1\\,500\\,000$ Ft induló tőkével nyit megtakarítási számlát, és emellett minden év elején még $250\\,000$ Ft-ot befizet évi 5%-os kamatos kamatra. Legalább hány év végén haladja meg az egyenlege az $5\\,000\\,000$ Ft-ot?`,
    steps: [
      {
        text: `$n$ év végén az egyenleg:
$$
S_n = 1\\,500\\,000 \\cdot 1{,}05^n + 250\\,000 \\cdot 1{,}05 \\cdot \\frac{1{,}05^n - 1}{0{,}05}.
$$
Vegyük észre, hogy $\\frac{250\\,000 \\cdot 1{,}05}{0{,}05} = 5\\,250\\,000$, ezért:
$$
S_n = (1\\,500\\,000 + 5\\,250\\,000) \\cdot 1{,}05^n - 5\\,250\\,000 = 6\\,750\\,000 \\cdot 1{,}05^n - 5\\,250\\,000.
$$`,
      },
      {
        text: `Az $S_n > 5\\,000\\,000$ egyenlőtlenségből:
$$
6\\,750\\,000 \\cdot 1{,}05^n > 10\\,250\\,000 \\;\\Rightarrow\\; 1{,}05^n > \\frac{10\\,250}{6\\,750} \\approx 1{,}5185 \\;\\Rightarrow\\; n > \\frac{\\lg 1{,}5185}{\\lg 1{,}05} \\approx 8{,}56.
$$`,
      },
      { text: `**Ellenőrzés:** $n = 8$ év után $S_8 \\approx 4\\,722\\,824$ Ft (még kevés), $n = 9$ év után $S_9 \\approx 5\\,221\\,465$ Ft ✓.` },
    ],
    answer: `Legalább 9 év végén haladja meg az egyenleg az $5\\,000\\,000$ Ft-ot.`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'Év eleji és év végi befizetés szorzójának összekeverése',
    wrong: `„Minden év elején $100\\,000$ Ft-ot teszek be 5 évig 5%-ra, tehát $S = 100\\,000 \\cdot \\frac{1{,}05^5 - 1}{0{,}05}$.”`,
    why: `Ez a képlet az **év végi** befizetésre érvényes, ahol az utolsó befizetés 0 évig kamatozik. Év eleji befizetésnél még az utolsó befizetés is kamatozik 1 évet, így lemaradt egy $1{,}05$-ös szorzó.`,
    right: `Év eleji befizetésnél: $S = 100\\,000 \\cdot 1{,}05 \\cdot \\frac{1{,}05^5 - 1}{0{,}05}$ — mindig nézd meg, hány évig kamatozik az utolsó befizetés!`,
  },
  {
    type: 'mistake',
    title: 'Havi törlesztésnél éves kamattényező használata',
    wrong: `„Évi 6%-os hitelnél 36 hónapra $q = 1{,}06$ és $n = 36$.”`,
    why: `Az $1{,}06^{36}$ havi 6%-os kamatot jelentene (ami évi több mint 700%!), nem évi 6%-ot!`,
    right: `Havi tőkésítésnél és törlesztésnél az éves kamatot el kell osztani 12-vel: $q_{\\text{ho}} = 1 + \\frac{p}{1200} = 1{,}005$, és $n = 36$.`,
  },
  {
    type: 'mistake',
    title: 'A hitel összes visszafizetésének azonosítása H · qⁿ-nel',
    wrong: `„$4\\,000\\,000$ Ft hitel 5 évre 8%-on összesen $4\\,000\\,000 \\cdot 1{,}08^5 \\approx 5\\,877\\,312$ Ft-ba kerül.”`,
    why: `Ez csak akkor lenne igaz, ha 5 évig egy fillért sem fizetnél vissza, majd az 5. év végén egy összegben törlesztenéd az egészet. Annuitásnál közben folyamatosan csökken a tőketartozás, ezért kevesebb kamat rakódik rá.`,
    right: `Először számold ki az annuitásos törlesztőt ($T \\approx 1\\,001\\,826$ Ft), és az összes visszafizetés $5 \\cdot T \\approx 5\\,009\\,129$ Ft.`,
  },
  {
    type: 'mistake',
    title: 'Csak a névleges kamatláb összehasonlítása THM nélkül',
    wrong: `„Az A bank kamata 6%, a B banké 7,2%, tehát biztosan az A bank az olcsóbb.”`,
    why: `A folyósítási díj, bírálati díj és a havi kezelési költség együtt könnyen drágábbá teheti az alacsonyabb kamatú hitelt.`,
    right: `Mindig a **teljes visszafizetett összeget** (törlesztők + összes díj) vagy a **THM**-et hasonlítsd össze!`,
  },
  {
    type: 'mistake',
    title: 'A felvett tőke levonásának elfelejtése a kamatköltségnél',
    wrong: `„60 hónapig fizettem $96\\,664$ Ft-ot, tehát $5\\,799\\,840$ Ft kamatot fizettem a banknak.”`,
    why: `A $60 \\cdot T$ az **összes visszafizetés**, amely magában foglalja magát a felvett $5\\,000\\,000$ Ft tőkét is.`,
    right: `A teljes kamatköltség $K = n \\cdot T - H = 5\\,799\\,840 - 5\\,000\\,000 = 799\\,840$ Ft (megtakarításnál ugyanígy: $K = S_n - n \\cdot x$).`,
  },

  // ── Így jöhet az érettségin ────────────────────────────────
  { type: 'section', title: 'Így jöhet az érettségin' },
  {
    type: 'exam-task',
    title: 'Rendszeres megtakarítás (rövid feladat)',
    points: 4,
    levels: KOZEP,
    problem: `Péter 5 éven át minden év január 1-jén $80\\,000$ Ft-ot tesz be egy évi 5%-os kamatos kamatot fizető megtakarítási számlára. Mennyi pénz lesz a számlán az 5. év december 31-én, és ebből mennyi a kamat? (A válaszokat forintra kerekítve add meg!)`,
    steps: [
      {
        text: `Év eleji befizetés ($x = 80\\,000$ Ft, $q = 1{,}05$, $n = 5$):
$$
S_5 = 80\\,000 \\cdot 1{,}05 \\cdot \\frac{1{,}05^5 - 1}{0{,}05} = 84\\,000 \\cdot \\frac{0{,}27628156}{0{,}05} \\approx 464\\,153 \\text{ Ft}.
$$`,
      },
      { text: `A saját befizetés $5 \\cdot 80\\,000 = 400\\,000$ Ft, így a kamat $464\\,153 - 400\\,000 = 64\\,153$ Ft.` },
    ],
    answer: `Kb. $464\\,153$ Ft lesz a számlán, ebből kb. $64\\,153$ Ft a kamat.`,
    scoring: [
      `1 pont: a kamattényező ($q = 1{,}05$) és az év eleji befizetés felismerése.`,
      `2 pont: a mértani sorozat összegképletének helyes felírása és $S_5 \\approx 464\\,153$ Ft kiszámítása. *Év végi képlettel ($442\\,051$ Ft) legfeljebb 1 pont jár ebből.*`,
      `1 pont: a kamatnyereség ($64\\,153$ Ft) helyes kiszámítása.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Lakásfelújítás: megtakarítás és hitel',
    points: 12,
    levels: KOZEP,
    problem: `Egy család lakásfelújításra készül.
a) 3 éven át minden hónap elején $40\\,000$ Ft-ot tesznek be egy évi 6%-os névleges kamatú (havi tőkésítésű) számlára. Mennyi pénzük gyűlik össze a 3. év végére? (4 pont)
b) A hiányzó $3\\,000\\,000$ Ft-ot 4 évre (48 hónapra), évi 9%-os névleges kamatra (havi $0{,}75\\%$) veszik fel annuitásos hitelként. Mennyi lesz a havi törlesztőrészlet, és mennyi az összes kamatköltség? (5 pont)
c) Ha ugyanezt a $3\\,000\\,000$ Ft-os hitelt 6 évre (72 hónapra) vennék fel, a havi törlesztő kb. $54\\,077$ Ft lenne. Mennyivel több kamatot fizetnének ki a 6 éves futamidővel, mint a 4 évessel? (3 pont)`,
    steps: [
      {
        text: `**a)** Havi kamattényező $q = 1 + \\frac{6}{1200} = 1{,}005$, $n = 36$:
$$
S_{36} = 40\\,000 \\cdot 1{,}005 \\cdot \\frac{1{,}005^{36} - 1}{0{,}005} \\approx 1\\,581\\,311 \\text{ Ft}.
$$`,
      },
      {
        text: `**b)** $H = 3\\,000\\,000$ Ft, $q = 1{,}0075$, $n = 48$:
$$
T_{48} = 3\\,000\\,000 \\cdot 1{,}0075^{48} \\cdot \\frac{0{,}0075}{1{,}0075^{48} - 1} \\approx 74\\,655 \\text{ Ft/hó}.
$$
Összes visszafizetés: $48 \\cdot T_{48} \\approx 3\\,583\\,446$ Ft, teljes kamat: kb. $583\\,446$ Ft.`,
      },
      {
        text: `**c)** 6 év alatt az összes visszafizetés $72 \\cdot 54\\,077 = 3\\,893\\,544$ Ft (pontos $T$-vel $3\\,893\\,516$ Ft), a kamat kb. $893\\,516$ Ft. A különbség: $893\\,516 - 583\\,446 = 310\\,070$ Ft plusz kamat.`,
      },
    ],
    answer: `a) kb. $1\\,581\\,311$ Ft; b) kb. $74\\,655$ Ft/hó, kamat kb. $583\\,446$ Ft; c) kb. $310\\,070$ Ft-tal több kamatot.`,
    scoring: [
      `a) 4 pont: 1 pont $q = 1{,}005$ és $n = 36$; 2 pont a helyes képlet; 1 pont az eredmény ($1\\,581\\,311$ Ft).`,
      `b) 5 pont: 1 pont $q = 1{,}0075$ és $n = 48$; 2 pont az annuitásos képlet és $T_{48} \\approx 74\\,655$ Ft; 2 pont az összes visszafizetés és a $583\\,446$ Ft kamat kiszámítása.`,
      `c) 3 pont: 1 pont a 6 éves összes visszafizetés ($3\\,893\\,516$ Ft vagy $3\\,893\\,544$ Ft); 1 pont a kamat; 1 pont a különbség ($\\approx 310\\,070$ Ft).`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Lakásvásárlási terv: induló tőke, megtakarítás és hitel',
    points: 15,
    levels: EMELT,
    problem: `Egy fiatal pár $2\\,000\\,000$ Ft induló tőkével rendelkezik, és emellett minden év elején $300\\,000$ Ft-ot fizet be egy évi 6%-os kamatos kamatot fizető számlára.
a) Mennyi pénzük lesz a 6. év végén? (4 pont)
b) Legalább hány évig kellene így gyűjteniük, hogy az egyenlegük elérje a $10\\,000\\,000$ Ft-ot? (5 pont)
c) A 6. év végén inkább lakást vesznek, amihez $10\\,000\\,000$ Ft hitelt vesznek fel 10 évre (120 hónapra), évi 6%-os kamatra (havi $0{,}5\\%$). Mennyi lesz a havi törlesztőrészlet, és mekkora lesz a fennálló tőketartozásuk pontosan 5 év (60 törlesztés) után? (6 pont)`,
    steps: [
      {
        text: `**a)** Az induló tőke és a gyűjtőjáradék összege 6 év után:
$$
S_6 = 2\\,000\\,000 \\cdot 1{,}06^6 + 300\\,000 \\cdot 1{,}06 \\cdot \\frac{1{,}06^6 - 1}{0{,}06} \\approx 2\\,837\\,038 + 2\\,218\\,152 = 5\\,055\\,190 \\text{ Ft}.
$$`,
      },
      {
        text: `**b)** Mivel $\\frac{300\\,000 \\cdot 1{,}06}{0{,}06} = 5\\,300\\,000$:
$$
S_n = (2\\,000\\,000 + 5\\,300\\,000) \\cdot 1{,}06^n - 5\\,300\\,000 \\ge 10\\,000\\,000 \\;\\Rightarrow\\; 1{,}06^n \\ge \\frac{15\\,300}{7\\,300} \\approx 2{,}0959.
$$
Innen $n \\ge \\frac{\\lg 2{,}0959}{\\lg 1{,}06} \\approx 12{,}70$, tehát legalább **13 évig**. (Ellenőrzés: $S_{12} \\approx 9\\,389\\,034$ Ft, $S_{13} \\approx 10\\,270\\,376$ Ft ✓.)`,
      },
      {
        text: `**c)** $H = 10\\,000\\,000$ Ft, $q = 1{,}005$, $n = 120$:
$$
T = 10\\,000\\,000 \\cdot 1{,}005^{120} \\cdot \\frac{0{,}005}{1{,}005^{120} - 1} \\approx 111\\,021 \\text{ Ft/hó}.
$$
A 60. törlesztés utáni fennálló tartozás:
$$
H_{60} = 10\\,000\\,000 \\cdot 1{,}005^{60} - 111\\,020{,}50 \\cdot \\frac{1{,}005^{60} - 1}{0{,}005} \\approx 5\\,742\\,598 \\text{ Ft}.
$$
(Figyeld meg: a futamidő felénél még a tőke több mint 57%-a hátravan!)`,
      },
    ],
    answer: `a) kb. $5\\,055\\,190$ Ft; b) legalább 13 évig; c) $T \\approx 111\\,021$ Ft/hó, $H_{60} \\approx 5\\,742\\,598$ Ft.`,
    scoring: [
      `a) 4 pont: 1 pont a $2\\,000\\,000 \\cdot 1{,}06^6$ tagért; 2 pont a gyűjtőjáradék képletéért; 1 pont a végeredményért ($5\\,055\\,190$ Ft).`,
      `b) 5 pont: 2 pont az egyenlőtlenség $1{,}06^n$-re rendezéséért; 2 pont a logaritmusos megoldásért ($n \\ge 12{,}70$); 1 pont a felfelé kerekítésért és ellenőrzésért ($n = 13$).`,
      `c) 6 pont: 1 pont $q = 1{,}005$, $n = 120$; 2 pont $T \\approx 111\\,021$ Ft; 2 pont a $H_{60}$ képlet helyes felírásáért; 1 pont az eredményért ($5\\,742\\,598$ Ft).`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Hitelajánlatok, törlesztési terv és előtörlesztés',
    points: 16,
    levels: EMELT,
    problem: `Egy $3\\,000\\,000$ Ft-os, 4 éves, évente egyszer (év végén) törlesztett hitelre két banki ajánlat van:
- **„A” bank:** évi 8%-os kamat és $90\\,000$ Ft egyszeri folyósítási díj.
- **„B” bank:** évi $9{,}5\\%$-os kamat, díjak nélkül.
a) Melyik bank ajánlata olcsóbb a teljes 4 évre nézve, és mennyivel? (6 pont)
b) A család az „A” bankot választja. Készítsd el az 1. és a 2. év törlesztési tervét (nyitó tartozás, kamat, tőketörlesztés, záró tartozás)! (5 pont)
c) A 2. év végén $600\\,000$ Ft-ot előtörlesztenek, amelynek $1\\%$-os ($6000$ Ft) előtörlesztési díja van. Mennyi lesz az új éves törlesztőrészlet a maradék 2 évre, és mennyi tiszta (díjjal csökkentett) kamatmegtakarítást érnek el? (5 pont)`,
    steps: [
      {
        text: `**a)** „A” bank ($q = 1{,}08$): $T_A = 3\\,000\\,000 \\cdot 1{,}08^4 \\cdot \\frac{0{,}08}{1{,}08^4 - 1} \\approx 905\\,762$ Ft/év. Teljes költség a díjjal: $4 \\cdot T_A + 90\\,000 \\approx 3\\,713\\,050$ Ft.
„B” bank ($q = 1{,}095$): $T_B = 3\\,000\\,000 \\cdot 1{,}095^4 \\cdot \\frac{0{,}095}{1{,}095^4 - 1} \\approx 936\\,189$ Ft/év. Teljes költség: $4 \\cdot T_B \\approx 3\\,744\\,756$ Ft.
Az „A” bank kb. $31\\,706$ Ft-tal olcsóbb.`,
      },
      {
        text: `**b)** Az „A” bank 1–2. évi törlesztési terve ($T_A \\approx 905\\,762$ Ft):
- **1. év:** nyitó $3\\,000\\,000$ Ft; kamat $240\\,000$ Ft; tőke $665\\,762$ Ft; záró $2\\,334\\,238$ Ft.
- **2. év:** nyitó $2\\,334\\,238$ Ft; kamat $186\\,739$ Ft; tőke $719\\,023$ Ft; záró $1\\,615\\,214$ Ft.`,
      },
      {
        text: `**c)** Előtörlesztés utáni tőke: $1\\,615\\,214 - 600\\,000 = 1\\,015\\,214$ Ft. Az új törlesztőrészlet a maradék 2 évre:
$$
T' = 1\\,015\\,214 \\cdot 1{,}08^2 \\cdot \\frac{0{,}08}{1{,}08^2 - 1} \\approx 569\\,301 \\text{ Ft/év}.
$$
Bruttó megtakarítás: $2 \\cdot (905\\,762 - 569\\,301) - 600\\,000 \\approx 72\\,923$ Ft. A $6000$ Ft-os előtörlesztési díjat levonva a tiszta megtakarítás kb. $66\\,923$ Ft.`,
      },
    ],
    answer: `a) Az „A” bank olcsóbb kb. $31\\,706$ Ft-tal; b) 1. év záró: $2\\,334\\,238$ Ft, 2. év záró: $1\\,615\\,214$ Ft; c) $T' \\approx 569\\,301$ Ft/év, tiszta megtakarítás kb. $66\\,923$ Ft.`,
    scoring: [
      `a) 6 pont: 2 pont $T_A \\approx 905\\,762$ Ft és az „A” összköltség ($3\\,713\\,050$ Ft); 2 pont $T_B \\approx 936\\,189$ Ft és a „B” összköltség ($3\\,744\\,756$ Ft); 2 pont a helyes összehasonlítás és különbség ($31\\,706$ Ft).`,
      `b) 5 pont: 2 pont az 1. év teljes soráért; 3 pont a 2. év helyes soráért (kamat a 2. év nyitó tartozásából, záró $1\\,615\\,214$ Ft).`,
      `c) 5 pont: 1 pont a maradék tőkéért ($1\\,015\\,214$ Ft); 2 pont az új törlesztőrészletért ($569\\,301$ Ft); 1 pont a bruttó kamatmegtakarításért ($72\\,923$ Ft); 1 pont az előtörlesztési díj levonásáért ($66\\,923$ Ft).`,
    ],
  },
];
