import type { ExamType, LessonBlock } from '../../../types';
import {
  CommonRemainderDiagram,
  DivisionWithRemainderBar,
  DivisorPairsArc,
  MultipleJumpLine,
  RectangleFactorModels,
  RemainderCycleWheel,
  SquareDivisorTable,
} from './figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

const SUMMARY_NEGYEDIK = [
  `**Osztó és többszörös:** ha egy szorzásban $4 \\cdot 5 = 20$, akkor a **4** és az **5** **osztója** a 20-nak, a **20** pedig **többszöröse** a 4-nek és az 5-nek.`,
  `**1 és önmaga:** minden pozitív egész számnak osztója az **1** és **önmaga**.`,
  `**Osztópárok:** írd fel az osztókat növekvő sorban kívülről befelé haladva ($1$ és $n$, $2$ és $n:2$, …), így biztosan nem marad ki egyetlen osztó sem!`,
  `**Többszörösök:** egy szám többszöröseit úgy kapjuk, hogy megszorozzuk $1$-gyel, $2$-vel, $3$-mal, … (végtelen sok van belőlük).`,
  `**Maradékos osztás:** $D = q \\cdot d + r$, ahol a **maradék mindig kisebb az osztónál** ($0 \\le r < d$). Ellenőrzés: hányados · osztó + maradék = osztandó.`,
];

const SUMMARY_FELSO = [
  `**Osztó és többszörös:** $a$ osztója $b$-nek ($a \\mid b$), ha $b = k \\cdot a$ valamilyen $k$ egész számmal; ekkor $b$ többszöröse $a$-nak. A **0** minden nemnulla számnak többszöröse, de **0-val nem osztunk** (a 0 nem osztója semminek).`,
  `**Osztópárok és négyzetszámok:** minden osztó párba állítható ($d$ párja $n : d$). Ezért az osztók száma csak akkor **páratlan**, ha $n$ **négyzetszám** ($k \\cdot k$). Pontosan 3 osztója csak a prímszámok négyzeteinek van.`,
  `**Közös osztók és közös többszörösök:** írd fel mindkét szám osztóit (vagy első többszöröseit), és keresd meg a közös elemeket.`,
  `**Maradékos osztás:** $a = q \\cdot b + r$, ahol $0 \\le r < b$. Ha visszafelé keresed az osztandót, mindig ellenőrizd, hogy $r < b$ teljesül-e!`,
  `**Közös maradék vs. közös hiány:** azonos maradéknál $N = k \\cdot L + r$ (hozzáadjuk a maradékot a közös többszöröshöz), azonos hiánynál $N = k \\cdot L - h$ (kivonjuk a hiányt).`,
];

/**
 * 3.5 Osztó és többszörös – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const osztoTobbszorosTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `Ha 12 szál virágot egyenlő csokrokba akarsz kötni úgy, hogy egyetlen szál se maradjon ki, köthetsz 2 darab 6-os, 3 darab 4-es, 4 darab 3-as, 6 darab 2-es, 1 darab 12-es vagy 12 darab 1-es csokrot. Azok a számok, amelyekkel a 12 maradék nélkül elosztható, a 12 **osztói**. Ebben a leckében megtanulod megkülönböztetni az **osztót** és a **többszöröst**, megismerkedsz az **osztópárok** módszerével és a **maradékos osztás** ellenőrzésével.`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `Az **osztó** és a **többszörös** fogalma a számelmélet alapköve: erre épülnek a prímszámok, a prímtényezős felbontás, a közös osztók és többszörösök, valamint a felvételi egyik legkedveltebb területe, a **maradékos feladatok**. Ebben a leckében rendszerezzük az osztópárokat (és a négyzetszámok különlegességét), a közös osztók és többszörösök keresését, az intervallumban lévő többszörösök megszámolását, valamint a 8. osztályban gyakori **periodikus maradékos** és **együttes maradékos** feladványokat.`,
  },

  // ── 1. Mi az osztó és mi a többszörös? ─────────────────────
  { type: 'section', title: 'Mi az osztó és mi a többszörös?' },
  {
    type: 'definition',
    term: 'Osztó és többszörös',
    body: `Legyen $a$ és $b$ pozitív egész szám.
- Az $a$ szám **osztója** a $b$ számnak, ha a $b : a$ osztás **maradéka 0** (vagyis $b$ felírható $k \\cdot a$ alakban valamilyen $k$ pozitív egész számmal).
- Ekkor fordítva: a $b$ szám **többszöröse** az $a$ számnak.

*Példa a szorzótáblából:* mivel $3 \\cdot 8 = 24$, a **3** és a **8** is **osztója** a 24-nek, a **24** pedig **többszöröse** a 3-nak és a 8-nak is.`,
  },
  {
    type: 'figure',
    figure: (
      <RectangleFactorModels
        total={12}
        rects={[
          { rows: 1, cols: 12 },
          { rows: 2, cols: 6 },
          { rows: 3, cols: 4 },
        ]}
      />
    ),
    caption: 'A 12 négyzetet 3 különböző téglalapba rendezhetjük: $1 \\cdot 12$, $2 \\cdot 6$ és $3 \\cdot 4$. Ezek adják a 12 összes osztóját: 1, 2, 3, 4, 6, 12.',
  },
  {
    type: 'rule',
    title: 'Az 1, önmaga és a 0 szerepe',
    body: `- **Az 1** minden pozitív egész számnak **osztója** ($n : 1 = n$, maradék 0).
- **Önmaga:** minden pozitív egész szám **osztója önmagának** ($n : n = 1$), és egyszersmind az első pozitív **többszöröse** önmagának ($1 \\cdot n = n$).
- **Mekkora az osztó és mekkora a többszörös?** Pozitív számoknál az osztó legfeljebb akkora, mint a szám ($d \\le n$), a pozitív többszörös pedig legalább akkora ($t \\ge n$).`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `**Jelölés és a 0 szerepe:** matematikában a „$3$ osztója a $24$-nek” kijelentést függőleges vonallal írjuk: **$3 \\mid 24$** (kiolvasva: „3 osztja 24-et”), a tagadást pedig áthúzva: **$5 \\nmid 24$** („5 nem osztja 24-et”).

Mi a helyzet a **0**-val? Mivel $0 = 0 \\cdot 5$, a **0 minden nemnulla egész számnak többszöröse**! Viszont **0-val nem osztunk**, ezért a **0 nem osztója** egyetlen nemnulla számnak sem.`,
  },
  {
    type: 'mistake',
    title: 'Az irány felcserélése: „osztó” vagy „többszörös”?',
    wrong: `„A 4 többszöröse a 12-nek.” vagy „A 24 osztója a 6-nak.”`,
    why: `A két szó iránya ellentétes! A kisebb szám osztja a nagyobbat, a nagyobb szám pedig a kisebbnek a többszöröse.`,
    right: `A **4 osztója** a 12-nek (mert $12 : 4 = 3$), és a **12 többszöröse** a 4-nek (mert $12 = 3 \\cdot 4$). Ugyanígy a 24 többszöröse a 6-nak.`,
  },

  // ── 2. Egy szám összes osztója: az osztópárok módszere ────
  { type: 'section', title: 'Egy szám összes osztója: az osztópárok módszere' },
  {
    type: 'text',
    body: `Ha csak találomra keresed egy szám osztóit, könnyű kifelejteni egyet-egyet (például a 12-t vagy a 18-at a 36-nál). Az **osztópárok módszerével** viszont garantáltan megtalálod az összeset, ráadásul szép növekvő sorrendben!`,
  },
  {
    type: 'rule',
    title: 'Az osztópárok módszere',
    body: `Keressük meg például a **24** összes pozitív osztóját! Haladj 1-től felfelé, és minden osztó mellé írd oda a párját ($24 : \\text{osztó}$):
1. $1 \\cdot 24 = 24$ → osztópár: **1** és **24**
2. $2 \\cdot 12 = 24$ → osztópár: **2** és **12**
3. $3 \\cdot 8 = 24$ → osztópár: **3** és **8**
4. $4 \\cdot 6 = 24$ → osztópár: **4** és **6**
5. Következő lenne az 5, de az nem osztja a 24-et; utána már a **6** jönne, amelyik már megvan! Itt **megállunk**.

A 24 osztói növekvő sorrendben: **1, 2, 3, 4, 6, 8, 12, 24** (összesen 8 darab).`,
  },
  {
    type: 'figure',
    figure: <DivisorPairsArc numberLabel="24" divisors={[1, 2, 3, 4, 6, 8, 12, 24]} />,
    caption: 'A 24 osztópárjai szimmetrikusan rendeződnek: kívülről befelé haladva minden pár szorzata 24.',
  },
  {
    type: 'text',
    levels: FELSO,
    body: `**Miért különlegesek a négyzetszámok?** Nézzük meg a **36** osztópárjait:
- $1 \\cdot 36$, $2 \\cdot 18$, $3 \\cdot 12$, $4 \\cdot 9$, és végül **$6 \\cdot 6 = 36$**.

A **6** önmagával áll párban, ezért csak **egyszer** írjuk le a felsorolásba! Emiatt a 36-nak **9 darab** (páratlan sok) osztója van: 1, 2, 3, 4, 6, 9, 12, 18, 36.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <DivisorPairsArc numberLabel="36" divisors={[1, 2, 3, 4, 6, 9, 12, 18, 36]} />,
    caption: 'A 36 négyzetszám ($6 \\cdot 6$), ezért a középső 6-osnak nincs külön párja — az osztók száma páratlan (9 db).',
  },
  {
    type: 'tip',
    title: 'Meddig kell keresni az osztópárokat?',
    body: `Ha egymás után próbálod az 1, 2, 3, … számokat, mindig **ott állj meg**, ahol a két szám találkozik vagy átlépik egymást (a négyzetszám gyökénél, $\\sqrt{n}$-nél). Például a **48** esetén elég **6-ig** próbálkozni ($6 \\cdot 8 = 48$), mert a $7$ nem osztja, a $8$ pedig már szerepelt!`,
  },

  // ── 3. Páratlan számú osztó = négyzetszám (és osztók száma kis számoknál) ──
  {
    type: 'section',
    title: 'Páratlan számú osztó = négyzetszám (és osztók száma kis számoknál)',
    levels: FELSO,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `Minden pozitív osztót párba tudunk állítani a társa mellett: ha $d$ osztja $n$-et, akkor $n : d$ is osztja $n$-et. Például a 12 osztópárjai: $(1; 12)$, $(2; 6)$, $(3; 4)$ — minden pár **2 különböző** számot ad, ezért az osztók száma **páros**.

Mikor lesz mégis **páratlan** az osztók száma? Csak akkor, ha a középső pár két tagja **egyenlő**: $d = n : d$, vagyis $n = d \\cdot d = d^2$ — tehát $n$ **négyzetszám**!`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <SquareDivisorTable />,
    caption: 'Csak a négyzetszámoknak (1, 4, 9, 16, 25, …) van páratlan darabszámú pozitív osztójuk.',
  },
  {
    type: 'rule',
    title: 'Hány osztója lehet egy kis számnak? (1, 2, 3 vagy 4 osztó)',
    levels: FELSO,
    body: `A felvételin gyakran kérdezik, mely számoknak van pontosan 1, 2, 3 vagy 4 osztójuk:

| Osztók száma | Milyen számok ezek? | Példák |
| --- | --- | --- |
| **1 osztó** | Csak az **1** | 1 |
| **2 osztó** | **Prímszámok** ($1$ és önmaga) | 2, 3, 5, 7, 11, 13, 17, 19 |
| **3 osztó** | **Prímszámok négyzetei** ($p^2$: $1, p, p^2$) | $4 = 2^2$, $9 = 3^2$, $25 = 5^2$, $49 = 7^2$ |
| **4 osztó** | Két különböző prím szorzata ($p \\cdot q$) vagy prím köbe ($p^3$) | $6 = 2\\cdot 3$, $10 = 2\\cdot 5$, $8 = 2^3$, $27 = 3^3$ |

*Figyelem:* a **4** többszörösei közül az összetett alapú négyzetszámoknak már több osztójuk van: $16 = 4^2$-nek **5** osztója van ($1, 2, 4, 8, 16$), $36 = 6^2$-nak **9** osztója van!`,
  },
  {
    type: 'mistake',
    title: 'Összetett szám négyzetének is 3 osztót tulajdonít',
    levels: FELSO,
    wrong: `„A $16 = 4^2$ négyzetszám, tehát pontosan 3 osztója van: 1, 4 és 16.”`,
    why: `A 4 maga is osztható 2-vel, így a 2 és a 8 is osztója a 16-nak! Pontosan **3** osztója csak akkor van a négyzetszámnak, ha az alapja **prímszám** ($p^2$).`,
    right: `A **16** osztói: **1, 2, 4, 8, 16** (**5** db — páratlan, de nem 3!). Pontosan 3 osztója csak $4, 9, 25, 49, 121, \\dots$-nak van.`,
  },
  {
    type: 'tip',
    title: 'Négyzetszámok és 3 osztós számok gyors megszámolása egy határig',
    levels: FELSO,
    body: `Ha azt kérdezik, hány **páratlan osztójú** szám van $1$-től $100$-ig, ne keresd meg mind a 100 szám osztóit! Egyszerűen sorold fel a négyzetszámokat $100$-ig: $1^2, 2^2, 3^2, \\dots, 10^2$ — vagyis pontosan **10 darab** van. Ha **pontosan 3 osztójú** számokat kérdeznek $100$-ig, csak a prímszámok négyzeteit nézd: $2^2 = 4$, $3^2 = 9$, $5^2 = 25$, $7^2 = 49$ (**4 darab**; a $11^2 = 121$ már túl nagy).`,
  },

  // ── 4. Többszörösök és megszámlálás adott tartományban ───
  { type: 'section', title: 'Többszörösök és megszámlálás adott tartományban' },
  {
    type: 'text',
    body: `Egy szám osztóiból **véges sok** van (hiszen legfeljebb akkorák, mint maga a szám), a többszöröseiből viszont **végtelen sok**, mert bármilyen nagy egész számmal megszorozhatjuk.

*Példa:* a **7** első hat pozitív többszöröse: $7, 14, 21, 28, 35, 42$.
Ha azt kérdezik, melyek a 7-nek a **20 és 50 közé** eső többszörösei, akkor a szorzótáblából keressük az elsőt 20 fölött ($3 \\cdot 7 = 21$), és egyesével lépkedünk tovább $+7$-tel: **21, 28, 35, 42, 49** (5 darab).`,
  },
  {
    type: 'rule',
    title: 'Többszörösök megszámolása nagy intervallumban',
    levels: FELSO,
    body: `Mi van akkor, ha **1-től 500-ig** kell megszámolni a **6** többszöröseit? Nem szabad egyesével felsorolni!
- **1-től $N$-ig** a $d$ pozitív többszöröseinek száma egyszerűen az $N : d$ osztás **egész része** (hányadosa): $500 : 6 = 83$ (maradék 2), tehát **83 darab** ($1 \\cdot 6 = 6$-tól $83 \\cdot 6 = 498$-ig).
- Ha **$A$-tól $B$-ig** kérdezik (például 100-tól 500-ig), két biztos módszer is van:
  1. **Kivonással:** az $1\\dots B$ közötti darabszámból kivonjuk az $1\\dots (A-1)$ közötti darabszámot! ($500 : 6 = 83$ és $99 : 6 = 16$, így $83 - 16 = \\mathbf{67}$ darab.)
  2. **Első és utolsó többszörössel:** a 100 fölötti első $6$-os többszörös $102 = 17 \\cdot 6$, az utolsó $498 = 83 \\cdot 6$. A szorzók 17-től 83-ig futnak: $83 - 17 + 1 = \\mathbf{67}$ darab.`,
  },
  {
    type: 'mistake',
    title: 'A „+1” elhagyása intervallum megszámolásánál',
    levels: FELSO,
    wrong: `„A 17 · 6-tól 83 · 6-ig $83 - 17 = 66$ többszörös van.”`,
    why: `Ha kivonod a kezdősorszámot a végsorszámból, magát a kezdőelemet ($17 \\cdot 6 = 102$) is kivontad! Gondolj az 1-től 3-ig terjedő számokra: $3 - 1 = 2$, pedig 3 szám van (1, 2, 3).`,
    right: `Mindig add hozzá az 1-et, ha mindkét végpont benne van: $83 - 17 + 1 = 67$ darab.`,
  },

  // ── 5. Közös osztók és közös többszörösök ────────────────
  { type: 'section', title: 'Közös osztók és közös többszörösök', levels: FELSO },
  {
    type: 'definition',
    term: 'Közös osztó és közös többszörös',
    levels: FELSO,
    body: `- Két szám **közös osztói** azok a számok, amelyek **mindkettőnek** osztói.
  *Példa:* a 18 osztói: 1, 2, 3, 6, 9, 18; a 24 osztói: 1, 2, 3, 4, 6, 8, 12, 24. A **közös osztók**: **1, 2, 3, 6** (a legnagyobb közülük a 6).
- Két szám **közös többszörösei** azok a számok, amelyek **mindkettőnek** többszörösei.
  *Példa:* a 3 többszörösei: 3, 6, 9, **12**, 15, 18, 21, **24**, …; a 4 többszörösei: 4, 8, **12**, 16, 20, **24**, … A **közös többszörösök**: **12, 24, 36, …** (mind a 12 többszörösei!).`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <MultipleJumpLine max={24} stepA={3} stepB={4} />,
    caption: 'A 3-asával és 4-esével ugráló pontok először a 12-nél, majd a 24-nél találkoznak — ezek a közös többszörösök.',
  },
  {
    type: 'rule',
    title: 'Mit érdemes észrevenni a közös osztóknál és többszörösöknél?',
    levels: FELSO,
    body: `- Minden **közös osztó** osztója a legnagyobb közös osztónak (a 18 és 24 közös osztói pontosan a 6 osztói: 1, 2, 3, 6).
- Minden pozitív **közös többszörös** többszöröse a legkisebb pozitív közös többszörösnek (a 3 és 4 közös többszörösei pontosan a 12 többszörösei: 12, 24, 36, …).
- Ha az egyetlen közös pozitív osztó az **1** (például 8 és 9, vagy bármely két szomszédos egész szám), akkor a két szám **relatív prím**, és a legkisebb közös többszörösük egyszerűen a szorzatuk ($8 \\cdot 9 = 72$).`,
  },

  // ── 6. Maradékos osztás és ellenőrzése ─────────────────────
  { type: 'section', title: 'Maradékos osztás és ellenőrzése' },
  {
    type: 'definition',
    term: 'Maradékos osztás tétele',
    body: `Ha egy $D$ osztandót elosztunk egy $d$ pozitív osztóval, egyértelműen kapunk egy $q$ hányadost és egy $r$ maradékot úgy, hogy:
$$
D = q \\cdot d + r, \\qquad \\text{és} \\qquad 0 \\le r < d
$$
Vagyis a **maradék mindig nemnegatív, és szigorúan kisebb az osztónál**! Ha $r = 0$, akkor az osztás maradék nélküli ($d$ osztója $D$-nek).`,
  },
  {
    type: 'figure',
    figure: (
      <DivisionWithRemainderBar
        dividend={23}
        divisor={5}
        quotient={4}
        remainder={3}
        caption="23 : 5 = 4, maradék 3, mert 4 · 5 + 3 = 23 és 3 < 5"
      />
    ),
    caption: 'A 23 szalagból 4 darab 5-ös fér ki, és egy 3 hosszú maradékdarab marad.',
  },
  {
    type: 'rule',
    title: 'Ellenőrzés és visszafejtés',
    body: `- **Ellenőrzés:** mindig szorozd vissza a hányadost az osztóval, és add hozzá a maradékot ($q \\cdot d + r = D$), majd ellenőrizd, hogy **maradék < osztó**!
- **Visszafejtés (osztandó keresése):** ha tudod, hogy egy számot $7$-tel osztva a hányados $12$, a maradék $5$, akkor a szám: $12 \\cdot 7 + 5 = 89$.
- **Legnagyobb / legkisebb szám adott hányadossal:** ha egy számot $8$-cal osztva a hányados $6$, akkor a maradék $0, 1, 2, 3, 4, 5, 6$ vagy $7$ lehet. Ezért a **legkisebb** ilyen szám $6 \\cdot 8 + 0 = 48$, a **legnagyobb** pedig $6 \\cdot 8 + 7 = 55$.`,
  },
  {
    type: 'mistake',
    title: 'Az osztónál nagyobb vagy egyenlő maradék',
    wrong: `„$29 : 4 = 6$, maradék 5, mert $6 \\cdot 4 + 5 = 29$.”`,
    why: `Bár a szorzás + összeadás igaz, az 5-ös maradék még tartalmaz egy egész 4-est! A maradék soha nem lehet akkora vagy nagyobb, mint az osztó.`,
    right: `$29 : 4 = 7$, maradék **1** ($7 \\cdot 4 + 1 = 29$, és $1 < 4$).`,
  },
  {
    type: 'tip',
    title: 'Figyelj a kérdésre szöveges maradékos feladatnál!',
    body: `Ha $38$ gyereket $6$-osával ültetünk kocsikba ($38 : 6 = 6$, mar. $2$):
- ha a kérdés az, **hány teljes kocsi telik meg**, a válasz a hányados (**6**);
- ha a kérdés az, **legalább hány kocsi kell**, hogy mindenki beférjen, a maradék $2$ gyereknek is kell még egy kocsi (**7**);
- ha azt kérdezik, **hányan ülnek az utolsó kocsiban**, a válasz a maradék (**2**).`,
  },

  // ── 7. Periodikus ismétlődés és közös maradékos feltételek ──
  { type: 'section', title: 'Periodikus ismétlődés és közös maradékos feltételek', levels: NYOLCADIK },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A **periodikus (ciklikus) ismétlődés** feladatai — a hét napjai ($7$-es ciklus), az óra ($12$-es vagy $24$-es ciklus), az ismétlődő gyöngysorok, betű- vagy számsorozatok $n$-edik eleme ($k$-as ciklus) — mind a maradékos osztáson alapulnak. A trükk: oszd el a lépések számát (vagy a sorszámot) a ciklus hosszával, és csak a **maradékot** lépd tovább!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <RemainderCycleWheel
        labels={['H', 'K', 'Sze', 'Cs', 'P', 'Szo', 'V']}
        startIndex={1}
        targetIndex={4}
        centerTitle="7 napos hét"
        centerSub="Kedd + 17 nap → 17 = 2·7 + 3 → Péntek"
      />
    ),
    caption: '17 nap múlva: 17 : 7 = 2, maradék 3. A 2 teljes hét után visszaérünk keddre, majd 3 napot lépünk tovább: Sze, Cs, Péntek.',
  },
  {
    type: 'rule',
    title: 'Sorszám keresése ismétlődő mintában',
    levels: NYOLCADIK,
    body: `- **Eltolásos feladat (pl. ma kedd van, mi lesz $N$ nap múlva?):** $N$-et elosztjuk $7$-tel. Ha a maradék $0$, ugyanaz a nap lesz; ha $r$, akkor $r$ napot lépünk előre.
- **Sorszámos sorozat (pl. A, B, C, D, A, B, C, D, …):** osszuk el a keresett sorszámot a ciklus hosszával ($k = 4$):
  - maradék $1 \\to$ az 1. elem (A),
  - maradék $2 \\to$ a 2. elem (B),
  - maradék $3 \\to$ a 3. elem (C),
  - **maradék $0 \\to$ a ciklus utolsó ($k$-adik) eleme (D)**!`,
  },

  // ── 8. Közös maradékos felvételi feladatok lépésről lépésre ─
  { type: 'section', title: 'Közös maradékos felvételi feladatok lépésről lépésre', levels: FELSO },
  {
    type: 'text',
    levels: FELSO,
    body: `A felvételi egyik legkedveltebb típusa, amikor egy olyan $N$ számot kell megkeresni, amely több osztóval osztva is adott maradékot ad (gyakran csomagolásos, dobozolásos szöveges feladat formájában). Három jellegzetes esetet érdemes elkülöníteni:`,
  },
  {
    type: 'rule',
    title: 'Három biztos recept közös maradékos feladatokra',
    levels: FELSO,
    body: `1. **Azonos maradék ($r$):** ha $d_1$-gyel és $d_2$-vel osztva is $r$ a maradék, akkor $N - r$ osztható mindkettővel, vagyis **közös többszörösük** ($L$ többszöröse):
   $$
   N = k \\cdot L + r
   $$
   *Példa:* 6-tal és 8-cal osztva is **3** a maradék ($L = 24$) $\\implies N \\in \\{27, 51, 75, \\dots\\}$ (ha $N > 3$, és a legkisebb pozitív megoldás kell, akkor a $k=0$ melletti $N = 3$ is megfelelhet, ha a feladat nem tiltja!).
2. **Azonos „hiány” ($h$):** ha minden osztónál ugyanannyi **hiányzik** a következő többszöröshöz ($d_1 - r_1 = d_2 - r_2 = h$), akkor $N + h$ osztható mindkettővel:
   $$
   N = k \\cdot L - h
   $$
   *Példa:* 6-tal osztva 4, 8-cal osztva 6 a maradék. Mindkettőből **$h = 2$ hiányzik**! Tehát $N + 2$ a $24$ többszöröse $\\implies N \\in \\{22, 46, 70, \\dots\\}$.
3. **Különböző maradékok és különböző hiányok:** írd fel a **nagyobb osztó** szerinti jelölteket ($d_{\\max} \\cdot m + r_{\\max}$), és keresd meg az elsőt, amelyik a kisebb osztóval is jó maradékot ad!
   *Példa:* 4-gyel osztva **1**, 5-tel osztva **2** a maradék. Az 5-ös jelöltek: $2, 7, 12, \\mathbf{17}, 22, \\dots$ — ezek közül a **17** ad 4-gyel osztva 1-et! A többi megoldás $17 + k \\cdot 20$ (vagyis $17, 37, 57, \\dots$).`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <CommonRemainderDiagram lcm={24} sameRemainder={3} sameDeficit={2} />,
    caption: 'Azonos maradéknál a közös többszörös fölé lépünk ($+3$), azonos hiánynál a közös többszörös alá ($-2$).',
  },
  {
    type: 'mistake',
    title: 'Azonos hiánynál hozzáadja a hiányt az LKKT-hoz kivonás helyett',
    levels: FELSO,
    wrong: `„Ha 6-tal osztva 4, 8-cal osztva 6 a maradék, akkor 2 hiányzik, tehát a szám $24 + 2 = 26$.”`,
    why: `A $26$ osztva $6$-tal $2$-t ad maradékul (nem $4$-et!), $8$-cal osztva pedig szintén $2$-t. Ha $2$ **hiányzik** ahhoz, hogy meglegyen a $24$, akkor a keresett szám **kisebb** $24$-nél!`,
    right: `Azonos hiánynál **kivonjuk** a hiányt a közös többszörösből: $24 - 2 = \\mathbf{22}$ ($22 : 6 = 3$ mar. $4$, $22 : 8 = 2$ mar. $6$ ✓).`,
  },
  {
    type: 'tip',
    title: 'Mindig írj gyors próbát a szöveges maradékos feladat végén!',
    levels: FELSO,
    body: `Miután megkaptad a jelölt számot, végezd el vele fejben az összes osztást, és ellenőrizd a szöveg összes feltételét is (pl. „10-nél több”, „kétjegyű”, „legfeljebb 100”, „maradék nélkül osztható még 7-tel”). Egy 5 másodperces próba kiszűri az előjel- és határhibákat!`,
  },

  // ── Összefoglaló kártyák ────────────────────────────────────
  { type: 'summary', levels: NEGYEDIK, items: SUMMARY_NEGYEDIK },
  { type: 'summary', levels: HATODIK, items: SUMMARY_FELSO },
  {
    type: 'summary',
    levels: NYOLCADIK,
    items: [
      ...SUMMARY_FELSO,
      `**Intervallum megszámolása:** $A$-tól $B$-ig a többszörösök száma a $B$-ig lévők és az $(A-1)$-ig lévők különbsége (vagy $\\text{utolsó sorszám} - \\text{első sorszám} + 1$).`,
      `**Ciklikus maradékok:** $k$ hosszú ciklusnál a maradék dönt ($17 = 2 \\cdot 7 + 3 \\implies$ $+3$ lépés; $0$ maradék $\\to$ a ciklus utolsó eleme).`,
    ],
  },

  // ── Villámellenőrzés ─────────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Ha $6 \\cdot 7 = 42$, melyik állítás **igaz**?`,
        options: ['A 42 osztója a 6-nak', 'A 7 többszöröse a 42-nek', 'A 6 osztója a 42-nek'],
        correct: 2,
        feedback: `A kisebb tényező (6 és 7) osztója a szorzatnak, a szorzat (42) pedig többszöröse a 6-nak és a 7-nek.`,
      },
      {
        question: `Egy számot **6-tal** elosztva a hányados **8**, a maradék **5**. Melyik ez a szám?`,
        options: ['48', '53', '46'],
        correct: 1,
        feedback: `Ellenőrzés visszafelé: $8 \\cdot 6 + 5 = 48 + 5 = 53$ (és $5 < 6$ ✓).`,
      },
      {
        question: `Melyik felsorolás tartalmazza a **18** **összes** pozitív osztóját?`,
        levels: NEGYEDIK,
        options: ['1, 2, 3, 6, 9, 18', '2, 3, 6, 9', '1, 2, 3, 6, 12, 18'],
        correct: 0,
        feedback: `Osztópárokkal: $1 \\cdot 18$, $2 \\cdot 9$, $3 \\cdot 6$ → **1, 2, 3, 6, 9, 18**. Ne felejtsd ki az 1-et és a 18-at sem!`,
      },
      {
        question: `Egy számot **7-tel** osztva **11** a hányados. Melyik a **legnagyobb** lehetséges osztandó?`,
        levels: NEGYEDIK,
        options: ['77', '83', '84'],
        correct: 1,
        feedback: `7-tel osztva a legnagyobb lehetséges maradék a **6** ($6 < 7$). Így a legnagyobb szám: $11 \\cdot 7 + 6 = 77 + 6 = 83$.`,
      },
      {
        question: `Melyik számnak van **páratlan sok** pozitív osztója?`,
        levels: FELSO,
        options: ['24', '25', '28'],
        correct: 1,
        feedback: `Csak a négyzetszámoknak van páratlan sok osztójuk! A $25 = 5^2$ osztói: 1, 5, 25 (3 darab).`,
      },
      {
        question: `Melyik számnak van **pontosan 3** pozitív osztója?`,
        levels: FELSO,
        options: ['16', '49', '12'],
        correct: 1,
        feedback: `Pontosan 3 osztója csak a prímszámok négyzeteinek van: $49 = 7^2$ osztói **1, 7, 49** (3 db). A 16-nak 5, a 12-nek 6 osztója van.`,
      },
      {
        question: `Melyik a **16** és a **24** **legnagyobb közös osztója**?`,
        levels: FELSO,
        options: ['4', '8', '48'],
        correct: 1,
        feedback: `A 16 osztói: 1, 2, 4, 8, 16; a 24 osztói: 1, 2, 3, 4, 6, 8, 12, 24. A közös osztók: 1, 2, 4, 8, a legnagyobb a **8**.`,
      },
      {
        question: `Melyik a **legkisebb pozitív** szám, amelyet **4-gyel** osztva **3**, **5-tel** osztva **4** a maradék?`,
        levels: FELSO,
        options: ['19', '21', '23'],
        correct: 0,
        feedback: `Mindkét osztónál **1 hiányzik** a következő többszöröshöz ($4 - 3 = 1$, $5 - 4 = 1$). A 4 és 5 legkisebb közös többszöröse $20$, ezért $20 - 1 = \\mathbf{19}$.`,
      },
      {
        question: `Hány darab **5-tel osztható** pozitív egész szám van **100-tól 200-ig** (mindkettőt beleértve)?`,
        levels: NYOLCADIK,
        options: ['20', '21', '19'],
        correct: 1,
        feedback: `$100 = 20 \\cdot 5$, $200 = 40 \\cdot 5$. A szorzók 20-tól 40-ig futnak: $40 - 20 + 1 = 21$ darab.`,
      },
      {
        question: `Ha ma **szerda** van, milyen nap lesz **100 nap múlva**?`,
        levels: NYOLCADIK,
        options: ['péntek', 'csütörtök', 'szombat'],
        correct: 0,
        feedback: `$100 : 7 = 14$, maradék **2** ($14 \\cdot 7 = 98$). 14 teljes hét után újra szerda van, majd 2 napot lépünk: csütörtök, **péntek**.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Lépésenként megoldott példák az osztópároktól a maradékos osztáson át a felvételi feladatokig.`,
  },
];
