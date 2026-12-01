import type { ExamType, LessonBlock } from '../../../types';
import { BackwardChain, LogicGrid, SolutionStepsFlow, TapeDiagram, TrialTable, grid } from './figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

const SUMMARY_KOZOS = [
  `A megoldás négy lépése: **megértés → terv → végrehajtás → ellenőrzés**, a végén szöveges válasszal.`,
  `Ha a végeredményt ismered, és a kezdetet keresed: **visszafelé** haladj, **fordított** műveletekkel.`,
  `Ha mennyiségeket hasonlítanak össze (többel, kevesebbel, -szor annyi): rajzolj **szakaszos ábrát**.`,
  `Próbálgass **rendszeresen**, táblázatban: a sorokból látszik, merre kell lépni.`,
  `Párosításnál (ki, mit, hol): **logikai táblázat**, ✓ és ✗ jelekkel.`,
];

/**
 * 1.6 Szöveges feladatok stratégiái – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const szovegesTheory: LessonBlock[] = [
  {
    type: 'text',
    body: `A szöveges feladatoknál ritkán a számolás a nehéz. Az a nehéz, hogy a szövegből **kitaláld, mit kell számolni**. Ebben a leckében olyan stratégiákat tanulsz, amelyek „lefordítják” a szöveget: **visszafelé következtetés**, **szakaszos ábra**, **rendszeres próbálgatás** és **logikai táblázat**. Mindegyiknél megnézzük, **mikor** érdemes elővenni, és **miért** működik.`,
  },

  // ── 1. A megoldás lépései ──────────────────────────────────
  { type: 'section', title: 'A szöveges feladat megoldásának lépései' },
  {
    type: 'text',
    body: `Minden szöveges feladatot ugyanazzal a négy lépéssel érdemes megoldani. A lépések akkor is segítenek, ha elsőre fogalmad sincs, hogyan kezdj hozzá: legalább azt tudod, **mi a következő teendő**.`,
  },
  {
    type: 'figure',
    figure: <SolutionStepsFlow />,
    caption: 'A négy lépés. Ha az ellenőrzésnél kiderül, hogy valami nem stimmel, a tervhez kell visszamenni, nem csak a számolást átnézni.',
  },
  {
    type: 'rule',
    title: 'A négy lépés',
    body: `1. **Megértés.** Olvasd el kétszer. Gyűjtsd ki: *mit tudunk* (számok, mértékegységgel együtt), és *mit kérdeznek* (húzd alá a kérdést).
2. **Terv.** Rajzolj, készíts táblázatot, válassz stratégiát. Itt dől el a feladat sorsa.
3. **Végrehajtás.** Számolj lépésenként, és írd mellé, mit jelent a kapott szám (pl. „Bori matricái”).
4. **Ellenőrzés.** A kapott eredményt helyettesítsd vissza **a szövegbe**, és írj **szöveges választ** arra, amit kérdeztek.`,
  },
  {
    type: 'definition',
    term: 'Adatok kigyűjtése',
    body: `A szövegből egy rövid jegyzetet készítünk: kik a szereplők, mennyi van kinek, és milyen **kapcsolat** van a mennyiségek között. A kapcsolatot jelző szavak:

| A szövegben | Kapcsolat |
|---|---|
| „…-val **több**”, „…-val **kevesebb**” | különbség |
| „**kétszer**, háromszor **annyi**” | szorzás, egyforma részek |
| „a **fele**, a **harmada**” | egyenlő részekre osztás |
| „**együtt**, összesen” | összeg |`,
  },
  {
    type: 'mistake',
    title: 'A kulcsszó csapdája',
    wrong: `„Peti 24 éves, és 3 évvel idősebb Áginál. A szövegben »több« (idősebb) van, tehát összeadok: Ági $24 + 3 = 27$ éves.”`,
    why: `A „3 évvel idősebb” **Petire** vonatkozik: Peti a nagyobb. Nem a szó dönti el a műveletet, hanem az, hogy **ki a több**.`,
    right: `Ági a kisebb, tehát Ági $24 - 3 = 21$ éves. Ellenőrzés: 24 tényleg 3-mal több 21-nél. ✓`,
  },

  // ── 2. Visszafelé következtetés ────────────────────────────
  { type: 'section', title: 'Visszafelé következtetés' },
  {
    type: 'text',
    body: `Vannak feladatok, amelyekben **a végeredményt ismerjük**, és azt kérdezik, mi volt **az elején**: „Gondoltam egy számra…”, „Ennyi pénze maradt, mennyivel indult?”. Ilyenkor nem kell találgatni: a lépéseket **visszafelé** járjuk be.`,
  },
  {
    type: 'rule',
    title: 'Visszafelé következtetés',
    body: `1. Írd fel a lépéseket **sorban**, ahogy a szövegben történtek.
2. Indulj a **végeredményből**.
3. Haladj **hátulról előre**, és minden lépésnél a **fordított műveletet** végezd:

| Előre | Visszafelé |
|---|---|
| hozzáadtam ($+$) | elveszek ($-$) |
| elvettem ($-$) | hozzáadok ($+$) |
| megszoroztam ($\\cdot$) | elosztom ($:$) |
| elosztottam ($:$) | megszorzom ($\\cdot$) |`,
  },
  {
    type: 'figure',
    figure: <BackwardChain boxes={['?', '', '', '45']} ops={['+ 7', '· 3', '− 6']} inverse={['− 7', ': 3', '+ 6']} />,
    caption: '„Gondoltam egy számra, hozzáadtam 7-et, megszoroztam 3-mal, elvettem 6-ot, és 45 lett.” Visszafelé: $45 + 6 = 51$, $51 : 3 = 17$, $17 - 7 = 10$.',
  },
  {
    type: 'text',
    body: `**Miért működik?** Minden művelet „visszacsinálható”: ha egy számhoz 7-et adtam, 7 elvételével visszakapom. Ha megszoroztam 3-mal, a 3-mal való osztás visszaállítja. Ezért a fordított lépésekkel lépésről lépésre visszajutunk a kezdőszámig.

Figyelj arra, hogy a **sorrend is megfordul**: ami előre az utolsó lépés volt, az visszafelé az első.`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `**Törtrészekkel.** Ha valaki elköltötte a pénze **harmadát**, akkor a pénze $\\frac{2}{3}$ része **maradt**. Visszafelé mindig a **maradékból** indulunk: ha 40 Ft maradt, és ez $\\frac{2}{3}$ rész, akkor $\\frac{1}{3}$ rész $40 : 2 = 20$ Ft, az egész pedig $3 \\cdot 20 = 60$ Ft.`,
  },
  {
    type: 'rule',
    title: 'Visszafelé törtrésszel',
    levels: FELSO,
    body: `1. Állapítsd meg, a **maradék** az előző mennyiség hányad része (elköltötte a harmadát → maradt $\\frac{2}{3}$).
2. A maradékból számold ki az **egy részt** (osztás a számlálóval).
3. Az egy részből az **egészet** (szorzás a nevezővel).`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Összetett lépések.** A „vitte el a **felét és még 2-t**” két művelet egymás után: előre $:2$, majd $-2$. Visszafelé ezért **előbb $+2$, utána $\\cdot 2$**. Ha a sorrendet felcseréled, más eredményt kapsz!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <BackwardChain boxes={['?', '', '5']} ops={[': 2', '− 2']} inverse={['· 2', '+ 2']} />,
    caption: '„Elvitte a felét és még 2-t, maradt 5.” Visszafelé: $5 + 2 = 7$, $7 \\cdot 2 = 14$. (Rossz sorrendben: $5 \\cdot 2 + 2 = 12$, ami nem jó: 12 fele és még 2 az 8, és 4 marad.)',
  },

  // ── 3. Szakaszos ábra ──────────────────────────────────────
  { type: 'section', title: 'Szakaszos ábra (szalagmodell)' },
  {
    type: 'text',
    body: `Ha a feladat **mennyiségeket hasonlít össze** („5-tel több”, „kétszer annyi”), rajzoljunk minden szereplőnek egy **szalagot** (téglalapot). Az egyforma mennyiségek egyforma hosszú szalagot kapnak, a nagyobbak hosszabbat. A rajzon a szöveg viszonyai **láthatóvá** válnak, és sokszor ránézésre kiderül, mit kell számolni.`,
  },
  {
    type: 'definition',
    term: 'Egység a szalagon',
    body: `Az ábra **legkisebb egyforma darabja**. Ha Peti kétszer annyit kap, mint Ági, akkor Ági szalagja 1 egység, Petié 2 ugyanilyen egység. A feladat általában arról szól, hogy **mennyi egy egység**.`,
  },
  {
    type: 'figure',
    figure: (
      <TapeDiagram
        unit={100}
        rows={[
          { label: 'Tomi', segs: [{ w: 1, text: '?' }] },
          { label: 'Marci', segs: [{ w: 1, text: '?' }, { w: 0.45, text: '5', tone: 'extra' }] },
        ]}
        total="együtt 31"
      />
    ),
    caption: '„Marcinak 5 golyóval több van, mint Tominak, együtt 31 golyójuk van.” Ha a többletet (5) levágjuk, **két egyforma** szakasz marad: $31 - 5 = 26$, így egy szakasz 13.',
  },
  {
    type: 'figure',
    figure: (
      <TapeDiagram
        rows={[
          { label: 'Ági', segs: [{ w: 1 }] },
          { label: 'Peti', segs: [{ w: 1 }, { w: 1 }] },
        ]}
        total="együtt 36"
      />
    ),
    caption: '„Peti kétszer annyi pénzt kap, mint Ági, együtt 36 ezer Ft-ot kapnak.” Ez összesen **3 egyforma egység**, tehát egy egység $36 : 3 = 12$ ezer Ft.',
  },
  {
    type: 'rule',
    title: 'Hogyan rajzolj szalagot?',
    body: `1. Kezdd a **legkisebb** mennyiséggel (vagy azzal, akihez a többieket hasonlítják): ő kapja az alapszalagot.
2. A „**kétszer annyi**” két ugyanilyen hosszú szalagdarab; az „**5-tel több**” egy alapszalag és egy kis toldalék, a „**5-tel kevesebb**” egy alapszalag, amelyből egy kis darab hiányzik.
3. Az ismert összeget vagy különbséget **kapcsos zárójellel** írd az ábrára; az ismeretlent jelöld **?**-lel.
4. Keresd meg, hány **egyforma egység** van, és mennyit érnek együtt.`,
  },
  {
    type: 'text',
    body: `**Miért működik?** Az ábrán a **különbség** és az **összeg** is egy-egy darab szalag. Ha a többletet levágjuk, csupa egyforma egység marad, és ezeket már csak el kell osztani egymás között. Ez a módszer akkor is működik, ha a szöveg nem összeget, hanem **különbséget** ad meg: a „háromszor annyi” és az „egyszer annyi” különbsége **két** egység.`,
  },

  // ── 4. Szakaszos ábra törtrészekkel ────────────────────────
  { type: 'section', title: 'Szakaszos ábra törtrészekkel', levels: FELSO },
  {
    type: 'text',
    levels: FELSO,
    body: `A szalag akkor a legerősebb, amikor **törtrészek** szerepelnek: „elköltötte a negyedét, a maradék harmadát…”. Ilyenkor **egyetlen** szalag az egész mennyiség, és ezt vágjuk egyenlő részekre. A kulcskérdés mindig: **minek** a negyede, **minek** a harmada?`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <TapeDiagram
        unit={80}
        labelWidth={52}
        rows={[
          {
            label: 'pénz',
            segs: [
              { w: 1, text: 'könyv', tone: 'used' },
              { w: 1, text: 'mozi', tone: 'extra' },
              { w: 1, text: '', tone: 'rest' },
              { w: 1, text: '', tone: 'rest' },
            ],
          },
        ]}
        braces={[
          { row: 0, from: 0, to: 1, text: 'negyede', side: 'top' },
          { row: 0, from: 1, to: 4, text: 'maradék: 3 egység', side: 'top' },
          { row: 0, from: 1, to: 2, text: 'harmada' },
          { row: 0, from: 2, to: 4, text: 'ami marad: 2 egység' },
        ]}
      />
    ),
    caption: '„A pénze negyedét könyvre, a maradék harmadát mozira költötte.” A negyed után 3 egység marad, ennek harmada 1 egység. Megmarad 2 egység, vagyis az egész pénz $\\frac{2}{4} = \\frac{1}{2}$ része.',
  },
  {
    type: 'rule',
    title: 'Törtrészek a szalagon',
    levels: FELSO,
    body: `1. Az **első** tört nevezője megmondja, hány egyenlő részre vágd a szalagot.
2. Satírozd be, amit elvittek, és jelöld kapcsos zárójellel a **maradékot**.
3. A következő tört **a maradékra** vonatkozik: a maradék egységeit vágd tovább.
4. Ha a maradék nem osztható el egyenlően, **finomítsd** az egységet: minden egységet vágj ketté (háromfelé…), amíg az osztás kijön.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <TapeDiagram
        unit={46}
        labelWidth={80}
        rows={[
          { label: 'harmadok', segs: [{ w: 2, text: 'harmada', tone: 'used' }, { w: 2 }, { w: 2 }] },
          {
            label: 'finomítva',
            segs: [
              { w: 1, tone: 'used' },
              { w: 1, tone: 'used' },
              { w: 1, text: '?', tone: 'extra' },
              { w: 1 },
              { w: 1 },
              { w: 1 },
            ],
          },
        ]}
        braces={[{ row: 1, from: 2, to: 6, text: 'maradék: 4 kis egység' }]}
      />
    ),
    caption: '„Elköltötte a harmadát, majd a maradék negyedét.” A maradék 2 egységet nem lehet 4 felé osztani, ezért minden egységet kettévágunk: 6 kis egység lesz, a maradék 4 kis egység, ennek negyede 1 kis egység.',
  },
  {
    type: 'mistake',
    title: '„A maradék fele” nem „az egész fele”',
    levels: FELSO,
    wrong: `„Elköltötte a pénze harmadát, majd a maradék felét. Összesen $\\frac{1}{3} + \\frac{1}{2} = \\frac{5}{6}$ részt költött el.”`,
    why: `A „fele” nem az egész pénzre, hanem **a maradékra** vonatkozik. A maradék csak $\\frac{2}{3}$ rész, ennek a fele kisebb, mint az egész fele.`,
    right: `A maradék $\\frac{2}{3}$, ennek fele $\\frac{1}{3}$. Elköltött $\\frac{1}{3} + \\frac{1}{3} = \\frac{2}{3}$ részt, maradt $\\frac{1}{3}$ rész. A szalagon ez azonnal látszik: 3 egységből 1 + 1 ment el.`,
  },

  // ── 5. Rendszeres próbálgatás ──────────────────────────────
  { type: 'section', title: 'Rendszeres próbálgatás táblázattal' },
  {
    type: 'text',
    body: `A próbálgatás **teljes értékű** stratégia, ha **rendszeresen** csináljuk. A találomra beírt számok nem vezetnek sehova; a táblázatba sorban beírt próbák viszont megmutatják, **merre** és **mennyit** kell lépni.`,
  },
  {
    type: 'rule',
    title: 'Rendszeres próbálgatás',
    body: `1. Válaszd ki, **melyik számot** próbálgatod (pl. a kisebbik számot, a tyúkok számát).
2. Készíts táblázatot: egy oszlop a próbált szám, a többi oszlop a **feltételek**.
3. Haladj **sorban** (egyesével, vagy nagyobb lépésekkel, ha messze vagy), és figyeld, hogyan **változik** az ellenőrzött érték.
4. Ha megvan a jó sor, ellenőrizd **minden** feltétellel.`,
  },
  {
    type: 'figure',
    figure: (
      <TrialTable
        headers={['egyik szám', 'másik szám', 'összeg', 'szorzat']}
        rows={[
          ['3', '12', '15', '36'],
          ['4', '11', '15', '44'],
          ['5', '10', '15', '50'],
          ['6', '9', '15', '54 ✓'],
        ]}
        highlightRow={3}
      />
    ),
    caption: '„Két szám összege 15, a szorzatuk 54.” Az összeget minden sorban megtartjuk, és figyeljük a szorzatot: egyre nő, tehát jó irányba haladunk. A 6 és a 9 jó.',
  },
  {
    type: 'text',
    body: `**Fejek és lábak.** Sok feladatban kétféle dolog van, és két összeget ismerünk (pl. tyúkok és nyulak: fejek és lábak száma). Kezdjük úgy, hogy **mind egyforma** (minden állat tyúk), majd cseréljünk egyesével. A táblázatból kiderül a lényeg: egy csere a fejek számát **nem** változtatja, a lábakét viszont **mindig ugyanannyival**.`,
  },
  {
    type: 'figure',
    figure: (
      <TrialTable
        headers={['tyúk', 'nyúl', 'fejek', 'lábak']}
        rows={[
          ['10', '0', '10', '20'],
          ['9', '1', '10', '22'],
          ['8', '2', '10', '24'],
          ['7', '3', '10', '26'],
        ]}
      />
    ),
    caption: '10 fej esetén: minden tyúk → nyúl csere 2-vel növeli a lábak számát (egy tyúknak 2, egy nyúlnak 4 lába van), a fejek száma marad 10.',
  },
  {
    type: 'rule',
    title: 'Ugrás a jó sorhoz',
    levels: FELSO,
    body: `Ha egy csere mindig ugyanannyival változtat, nem kell minden sort kiírni:

$$
\\text{cserék száma} = \\text{ami még hiányzik} : \\text{egy csere hatása}
$$

*Szemléltetés:* 10 fej és 32 láb. Csupa tyúkkal 20 láb van, hiányzik 12. Egy csere 2 lábat ad, tehát $12 : 2 = 6$ csere kell: 6 nyúl és 4 tyúk.`,
  },

  // ── 6. Logikai táblázat ────────────────────────────────────
  { type: 'section', title: 'Logikai táblázat' },
  {
    type: 'text',
    body: `„Ki melyik házban lakik?”, „Kinek milyen kisállata van?” Az ilyen **párosító** fejtörőkben sok állítás van, és fejben könnyű összekeverni őket. A logikai táblázat mindent egy helyen tart, és a hiányzó párokat a táblázat **kizárással** adja ki.`,
  },
  {
    type: 'definition',
    term: 'Logikai táblázat',
    body: `A sorokba az egyik csoport (pl. a gyerekek), az oszlopokba a másik csoport (pl. az állatok) kerül. Egy mezőbe:
- **✓**, ha a pár biztosan összetartozik;
- **✗**, ha biztosan nem tartozik össze.`,
  },
  {
    type: 'rule',
    title: 'Kizárás a táblázatban',
    body: `Ha minden szereplőhöz pontosan egy dolog tartozik (és minden dolog csak egy szereplőé):
1. Egy **✓** után a sora és az oszlopa **többi** mezőjébe ✗ kerül.
2. Ha egy sorban (vagy oszlopban) **csak egy üres mező** maradt, és a többi ✗, akkor oda ✓ kerül.
3. Ismételd ezt a két lépést, amíg lehet; ha elakadsz, olvasd el újra a feltételeket.`,
  },
  {
    type: 'figure',
    figure: <LogicGrid rowLabels={['Réka', 'Soma', 'Teó']} colLabels={['kutya', 'macska', 'hal']} cells={grid('xx?', 'xvx', '.x.')} />,
    caption: '„Soma macskás” → ✓, és a sorába, oszlopába ✗. „Réka nem kutyás” → ✗. Réka sorában már csak a hal maradt üresen, tehát Réka a halas (?).',
  },
  {
    type: 'text',
    levels: FELSO,
    body: `**Rejtett kizárás.** Nem minden feltétel mondja ki egyenesen, hogy „X nem…”. Ha például „a kutyás Rékánál idősebb”, abból az is következik, hogy **Réka nem a kutyás**: a feltétel két különböző emberről beszél. Az ilyen rejtett ✗-eket is írd be!`,
  },

  // ── 7. Szalagból egyenlet ──────────────────────────────────
  { type: 'section', title: 'A szakaszos ábrától az egyenletig', levels: NYOLCADIK },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A szakaszos ábra és az egyenlet **ugyanazt** mondja el, csak más nyelven. Ha a szalag egy egységét $x$-szel jelöljük, minden szalag felírható betűvel, és a kapcsos zárójel egyenletté válik.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <TapeDiagram
        unit={70}
        rows={[
          { label: 'Bea', segs: [{ w: 1, text: 'x' }] },
          { label: 'Anna', segs: [{ w: 1, text: 'x' }, { w: 1, text: 'x' }, { w: 0.8, text: '300', tone: 'extra' }] },
        ]}
        total="4800"
      />
    ),
    caption: '„Anna 300 Ft-tal többet kapott, mint Bea kétszerese; együtt 4800 Ft-juk van.” Az ábráról leolvasva: $x + (2x + 300) = 4800$, azaz $3x + 300 = 4800$.',
  },
  {
    type: 'rule',
    title: 'Ábráról egyenletre',
    levels: NYOLCADIK,
    body: `1. Az **egység** legyen $x$ (általában a legkisebb szereplő).
2. Minden szalagot írj fel $x$ segítségével (pl. $2x + 300$).
3. A kapcsos zárójel (összeg, különbség) adja az **egyenletet**.
4. Oldd meg, majd az $x$-ből számold ki **mindegyik** szereplőt, amit kérdeznek.

Az egyenletek megoldásáról részletesen az **Algebra** témakörben tanulsz.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Mikor melyik?** Egész számos, két-három szereplős feladatnál a szalag gyorsabb és szemléletesebb. Ha a számok kényelmetlenek (törtek, nagy számok), vagy sok a feltétel, az egyenlet biztosabb. A legjobb, ha a szalagot **tervként** rajzolod fel, és **erről** írod fel az egyenletet: így kisebb az esélye, hogy rossz egyenletet írsz.`,
  },

  // ── 8. Ellenőrzés és becslés ───────────────────────────────
  { type: 'section', title: 'Ellenőrzés és becslés' },
  {
    type: 'text',
    body: `Az ellenőrzés nem udvariassági lépés: a felvételin a rossz eredményt gyakran éppen ez szűri ki. A kapott számot nem a saját számolásodba, hanem **az eredeti szövegbe** helyettesítsd vissza, és nézd meg, **minden** állítás teljesül-e.`,
  },
  {
    type: 'rule',
    title: 'Ellenőrző kérdések',
    body: `1. **Teljesül minden feltétel?** Olvasd végig a szöveget a kapott számokkal.
2. **Értelmes a válasz?** Gyerekből, állatból, darabból nem lehet tört vagy negatív szám.
3. **Arra válaszoltam, amit kérdeztek?** Ha két ember pénzét kérdezik, mindkettőt meg kell adni.
4. **Szöveges válasz** mértékegységgel: „Borinak 19 matricája van.”`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Becslés.** Mielőtt pontosan számolnál, nézd meg, nagyjából mekkora lehet az eredmény. Ha három testvér együtt 23 000 Ft-ot gyűjtött, akkor egy testvérre átlagosan kb. 7700 Ft jut: a legkevesebbet gyűjtő ennél kevesebbet, a legtöbbet gyűjtő ennél többet gyűjtött. Ha a számolásod 25 000 Ft-ot ad valakinek, valahol hiba van.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Fejtörők több feltétellel.** Ha egy számra több feltétel is vonatkozik, a **legszigorúbb** feltétellel kezdj: az adja a legrövidebb listát, a többivel pedig ezt szűröd.

*Szemléltetés:* kétjegyű szám, jegyeinek összege 9, páros, és nagyobb 50-nél. A jegyösszeg 9 csak 9 számnál teljesül: 18, 27, 36, 45, 54, 63, 72, 81, 90. Ebből páros: 18, 36, 54, 72, 90; ebből 50-nél nagyobb: **54, 72, 90**. Ha a feladat egyetlen számot vár, akkor még egy feltétel hiányzik, vagy rosszul olvastuk el a szöveget.`,
  },
  {
    type: 'mistake',
    title: '„Az egyenletem teljesül, tehát jó”',
    levels: NYOLCADIK,
    wrong: `„Az $x = 1500$ kielégíti a $3x + 300 = 4800$ egyenletet, tehát kész vagyok.”`,
    why: `Ez csak azt mutatja, hogy az egyenletet jól **oldottad meg**. Azt nem, hogy az egyenletet jól **írtad fel**. Ha az egyenlet hibás, a „jó” megoldása is rossz válasz.`,
    right: `Ellenőrizz a **szöveg** alapján: Bea 1500 Ft, Anna $2 \\cdot 1500 + 300 = 3300$ Ft; együtt $4800$ Ft. ✓`,
  },

  // ── 9. Melyik stratégia? ───────────────────────────────────
  { type: 'section', title: 'Melyik stratégiát válasszam?' },
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `| Ha a szövegben… | akkor… |
|---|---|
| a **végeredmény** ismert, a kezdet a kérdés („gondoltam egy számra…”) | **visszafelé** következtetés |
| „…-val **több**/**kevesebb**”, „**kétszer annyi**”, „együtt” | **szakaszos ábra** |
| két feltétel van, és nem látod a módszert | **rendszeres próbálgatás** táblázatban |
| ki-mit-hol párosítás | **logikai táblázat** |`,
  },
  {
    type: 'text',
    levels: HATODIK,
    body: `| Ha a szövegben… | akkor… |
|---|---|
| a **végeredmény** ismert, a kezdet a kérdés | **visszafelé** következtetés (törtrésznél a maradékból) |
| több/kevesebb, „-szor annyi”, együtt | **szakaszos ábra** |
| „a **harmadát**…, a **maradék** felét…” | **szalag törtrészekkel** |
| kétféle dolog, két összeg (fejek és lábak) | **próbálgatás** táblázatban, ugrással |
| ki-mit-hol párosítás | **logikai táblázat** kizárással |`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `| Ha a szövegben… | akkor… |
|---|---|
| a **végeredmény** ismert, a kezdet a kérdés | **visszafelé** következtetés (figyelj a sorrendre!) |
| több/kevesebb, „-szor annyi”, együtt | **szakaszos ábra**, kényelmetlen számoknál **egyenlet** |
| „a **harmadát**…, a **maradék** felét…” | **szalag törtrészekkel** vagy visszafelé |
| kétféle dolog, két összeg | **próbálgatás** ugrással, vagy egyenlet |
| ki-mit-hol párosítás | **logikai táblázat** kizárással |
| több feltétel egy számra | **szűrés** a legszigorúbb feltétellel kezdve |`,
  },
  {
    type: 'text',
    body: `A stratégiák nem zárják ki egymást: egy feladatban gyakran kettőt is használsz (pl. törtrészes szalagot **és** visszafelé következtetést). A lényeg, hogy **legyen terved**, mielőtt számolni kezdesz.`,
  },

  // ── Összefoglaló, önellenőrzés ─────────────────────────────
  {
    type: 'summary',
    levels: NEGYEDIK,
    items: [
      ...SUMMARY_KOZOS,
      `Mindig a **szövegbe** helyettesítve ellenőrizz, és írj szöveges választ.`,
    ],
  },
  {
    type: 'summary',
    levels: HATODIK,
    items: [
      ...SUMMARY_KOZOS,
      `Törtrészeknél kérdezd meg: **minek** a része? A „maradék fele” nem az egész fele.`,
    ],
  },
  {
    type: 'summary',
    levels: NYOLCADIK,
    items: [
      ...SUMMARY_KOZOS,
      `Törtrészeknél kérdezd meg: **minek** a része? A „maradék fele” nem az egész fele.`,
      `A szalag egy egysége lehet $x$: az ábráról olvasd le az **egyenletet**.`,
      `Ellenőrizz a **szöveg** alapján, minden feltétellel, és **becsüld** meg előre az eredményt.`,
    ],
  },
  {
    type: 'check',
    questions: [
      {
        question: `Visszafelé következtetésnél melyik lépéssel kezdünk?`,
        options: [
          'A szöveg **utolsó** lépésével, a fordított művelettel',
          'A szöveg **első** lépésével, ugyanazzal a művelettel',
        ],
        correct: 0,
        feedback: `A végeredményből indulunk, tehát először az utolsó lépést „csináljuk vissza”, a fordított művelettel.`,
      },
      {
        question: `Peti kétszer annyi pénzt kap, mint Ági. Ha Ági szalagja 1 egység, hány egység együtt a kettőjüké?`,
        levels: NEGYEDIK,
        options: ['2', '3', '4'],
        correct: 1,
        feedback: `Petié 2 egység, Ágié 1 egység, együtt **3** egyforma egység.`,
      },
      {
        question: `Mikor van kész egy szöveges feladat megoldása?`,
        options: [
          'Amikor kijött egy szám',
          'Amikor a szöveg alapján ellenőriztük, és szöveges választ írtunk a kérdésre',
        ],
        correct: 1,
        feedback: `Az ellenőrzés és a szöveges válasz is a megoldás része: így derül ki, hogy a szám tényleg a kérdésre felel.`,
      },
      {
        question: `„Elköltötte a pénze harmadát, majd a **maradék** felét.” Az egész pénz hányad része maradt meg?`,
        levels: FELSO,
        options: ['$\\frac{1}{6}$', '$\\frac{1}{3}$', '$\\frac{1}{2}$'],
        correct: 1,
        feedback: `A harmad után $\\frac{2}{3}$ marad, ennek fele $\\frac{1}{3}$ megy el, tehát $\\frac{1}{3}$ marad.`,
      },
      {
        question: `A logikai táblázatban Soma sorába ✓ került a macskánál. Mi kerül Soma sorának többi mezőjébe?`,
        options: ['✓', '✗', 'Semmi, azokról nem tudunk semmit'],
        correct: 1,
        feedback: `Somának egy kisállata van, és az a macska, ezért a többi mezőbe ✗ kerül (és a macska oszlopának többi mezőjébe is).`,
      },
      {
        question: `A szalag egy egysége $x$. Anna szalagja két egység és még 300. Melyik kifejezés írja le Annát?`,
        levels: NYOLCADIK,
        options: ['$2x + 300$', '$2(x + 300)$', '$x + 600$'],
        correct: 0,
        feedback: `Két egység $2x$, és ehhez jön még a 300-as toldalék: $2x + 300$.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Lépésenként megoldott feladatok minden stratégiára, az egyszerűtől a felvételi szintig, tipikus hibákkal és pontozott felvételi feladatokkal.`,
  },
];
