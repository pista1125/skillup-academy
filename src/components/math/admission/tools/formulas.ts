import type { ExamType } from '../types';

/**
 * A felvételi képlettára. A központi írásbelin nincs képletgyűjtemény, ezért mindegyiket fejben kell tudni.
 * A szöveg markdown + KaTeX; a String.raw miatt a \ jelet egyszer kell írni.
 */
export interface AdmissionFormula {
  id: string;
  subtopic: string;
  levels: ExamType[];
  name: string;
  /** a képlet vagy szabály (önellenőrző módban ez takarható el) */
  rule: string;
  /** rövid számpélda */
  example: string;
  /** további keresőszavak */
  keywords: string;
}

const r = String.raw;
const LV: Record<string, ExamType> = { '4': '8-osztaly', '6': '6-osztaly', '8': '9-osztaly' };
/** szint: az évfolyamok számjegyei, pl. '468' = 4., 6. és 8. osztályosok */
const f = (subtopic: string, id: string, levels: string, name: string, rule: string, example: string, keywords: string): AdmissionFormula => ({
  id: `af-${id}`,
  subtopic,
  levels: [...levels].map((c) => LV[c]),
  name,
  rule,
  example,
  keywords,
});

export const ADMISSION_FORMULAS: AdmissionFormula[] = [
  // ── 1. Gondolkodási módszerek ──
  f('a-logic-halmazok', 'unio', '6', 'Két csoport együtt', r`együtt = első + második − közös rész`, r`12-en fociznak, 9-en úsznak, 4-en mindkettőt: $12 + 9 - 4 = 17$ gyerek sportol.`, 'halmaz unió metszet Venn-diagram logikai szita'),
  f('a-logic-halmazok', 'unio-jel', '8', 'Az unió elemszáma (logikai szita)', r`$|A \cup B| = |A| + |B| - |A \cap B|$`, r`Ha $|A| = 10$, $|B| = 7$ és $|A \cap B| = 3$, akkor $|A \cup B| = 14$.`, 'halmaz metszet Venn-diagram'),
  f('a-logic-halmazok', 'csak', '46', 'Csak az egyik csoportban', r`csak az egyikben = egész csoport − közös rész`, r`9 gyereknek van macskája, közülük 4-nek kutyája is: csak macskája $9 - 4 = 5$ gyereknek van.`, 'halmaz Venn-diagram'),
  f('a-logic-allitasok', 'tagadas', '468', 'A „minden” és a „van olyan” tagadása', r`A „minden …” tagadása: „van olyan, amelyik nem …”. A „van olyan …” tagadása: „egyik sem …”.`, r`„Minden alma piros.” Tagadása: „Van olyan alma, amelyik nem piros.”`, 'logika állítás'),
  f('a-logic-allitasok', 'legalabb', '8', 'A „legalább” és a „legfeljebb” tagadása', r`A „legalább 3” tagadása: „legfeljebb 2”. A „legfeljebb 3” tagadása: „legalább 4”.`, r`Ha nem igaz, hogy legalább 5 tanuló hiányzik, akkor legfeljebb 4 hiányzik.`, 'logika állítás'),
  f('a-logic-allitasok', 'ha-akkor', '8', 'Mikor hamis a „ha …, akkor …”?', r`Csak akkor hamis, ha a feltétel teljesül, de a következmény nem. A megfordítása külön állítás: nem biztos, hogy igaz.`, r`„Ha egy szám osztható 4-gyel, akkor páros” igaz. A megfordítása hamis: a 6 páros, de nem osztható 4-gyel.`, 'logika állítás megfordítás'),
  f('a-comb-elemi', 'szorzasi', '468', 'Szorzási szabály', r`Egymás utáni választásoknál a lehetőségek számát összeszorozzuk.`, r`3 póló és 4 nadrág: $3 \cdot 4 = 12$-féle öltözék.`, 'kombinatorika ágrajz lehetőség'),
  f('a-comb-elemi', 'nulla-elol', '468', 'Számok számkártyákból', r`Többjegyű szám nem kezdődhet 0-val: ha van 0-s kártya, az első helyre eggyel kevesebb kártya jöhet.`, r`A 0, 3, 5 kártyákból kirakható háromjegyű számok száma: $2 \cdot 2 \cdot 1 = 4$.`, 'kombinatorika számjegy'),
  f('a-comb-elemi', 'komplementer', '8', 'Összes mínusz rossz', r`jó esetek = összes eset − rossz esetek`, r`Két különböző színű dobókockával legalább egy hatos: $36 - 5 \cdot 5 = 11$ eset.`, 'kombinatorika komplementer legalább'),
  f('a-comb-sorrend', 'sorrend', '468', 'Különböző dolgok sorba rakása', r`3 dolog: $3 \cdot 2 \cdot 1$ sorrend; 4 dolog: $4 \cdot 3 \cdot 2 \cdot 1$ sorrend`, r`4 gyerek $4 \cdot 3 \cdot 2 \cdot 1 = 24$-féleképpen állhat sorba.`, 'kombinatorika permutáció faktoriális'),
  f('a-comb-sorrend', 'parok', '68', 'Párok száma (kézfogás, körmérkőzés)', r`$\dfrac{n \cdot (n - 1)}{2}$, ahol $n$ a résztvevők száma`, r`6 csapat, mindenki mindenkivel egyszer játszik: $6 \cdot 5 : 2 = 15$ meccs.`, 'kombinatorika kiválasztás'),
  f('a-comb-sorrend', 'ismetlodo', '8', 'Sorrendek egyforma elemekkel', r`Az összes sorrend számát elosztjuk az egyforma elemek egymás közti sorrendjeinek számával.`, r`Az ANNA betűi: $\dfrac{4 \cdot 3 \cdot 2 \cdot 1}{2 \cdot 2} = 6$ sorrend.`, 'kombinatorika ismétléses permutáció'),
  f('a-logic-sorozatok', 'lepesek', '46', 'Távoli elem egyenletes sorozatban', r`keresett szám = első szám + (hányadik − 1) · lépés`, r`5, 8, 11, … A 20. szám: $5 + 19 \cdot 3 = 62$.`, 'sorozat szabály tag'),
  f('a-logic-sorozatok', 'n-edik', '8', 'Az $n$-edik tag állandó különbségnél', r`$a_n = a_1 + (n - 1) \cdot d$`, r`$a_1 = 5$, $d = 3$: $a_{20} = 5 + 19 \cdot 3 = 62$.`, 'sorozat számtani tag különbség'),
  f('a-logic-sorozatok', 'minta', '468', 'Ismétlődő minta távoli eleme', r`Oszd el a sorszámot a minta hosszával! A maradék mutatja, hányadik elem a mintában; ha a maradék 0, akkor az utolsó.`, r`Piros, kék, zöld ismétlődik. Az 50. elem: $50 : 3 = 16$, maradék 2, tehát kék.`, 'sorozat periódus maradék gyöngysor'),
  f('a-logic-sorozatok', 'osszeg', '8', 'Az első $n$ pozitív egész szám összege', r`$1 + 2 + \dots + n = \dfrac{n \cdot (n + 1)}{2}$`, r`$1 + 2 + \dots + 10 = \dfrac{10 \cdot 11}{2} = 55$`, 'sorozat háromszögszám'),
  f('a-logic-szoveges', 'osszeg-kulonbseg', '468', 'Két szám az összegükből és a különbségükből', r`kisebb szám = (összeg − különbség) : 2; nagyobb szám = kisebb szám + különbség`, r`Összeg 30, különbség 4: a kisebb $(30 - 4) : 2 = 13$, a nagyobb 17.`, 'szakaszos ábra többel kevesebbel'),
  f('a-logic-szoveges', 'visszafele', '468', 'Visszafelé következtetés', r`Az utolsó lépéstől indulj, és mindig a fordított műveletet végezd el!`, r`Gondoltam egy számra, megszoroztam 3-mal, elvettem 5-öt, 16 lett: $(16 + 5) : 3 = 7$.`, 'gondoltam egy számra fordított művelet'),

  // ── 2. Törtek és tizedes törtek ──
  f('a-frac-ertelmezes', 'tort', '468', 'Mit mutat a tört?', r`A nevező (alul) megmutatja, hány egyenlő részre osztottuk az egészet, a számláló (felül) azt, hogy hány részt veszünk.`, r`$\frac{3}{4}$: az egészet 4 egyenlő részre osztjuk, és 3 részt veszünk.`, 'számláló nevező rész'),
  f('a-frac-ertelmezes', 'vegyes', '68', 'Vegyes szám átírása törtté', r`$a\,\dfrac{b}{c} = \dfrac{a \cdot c + b}{c}$`, r`$2\,\frac{3}{5} = \dfrac{2 \cdot 5 + 3}{5} = \dfrac{13}{5}$`, 'áltört vegyes szám'),
  f('a-frac-bovites', 'bovites', '468', 'Bővítés és egyszerűsítés', r`A számlálót és a nevezőt ugyanazzal a (nem 0) számmal szorozzuk vagy osztjuk: a tört értéke nem változik.`, r`$\frac{2}{3} = \frac{8}{12}$ (bővítés 4-gyel), $\frac{6}{10} = \frac{3}{5}$ (egyszerűsítés 2-vel)`, 'egyenlő törtek'),
  f('a-frac-osszehasonlitas', 'azonos-nevezo', '468', 'Törtek összehasonlítása', r`Egyenlő nevezőnél a nagyobb számlálójú a nagyobb. Egyenlő számlálónál a kisebb nevezőjű a nagyobb.`, r`$\frac{5}{8} > \frac{3}{8}$ és $\frac{3}{4} > \frac{3}{5}$`, 'nagyobb kisebb közös nevező'),
  f('a-num-tortek', 'ossz-azonos', '468', 'Összeadás, kivonás egyenlő nevezővel', r`A számlálókat összeadjuk vagy kivonjuk, a nevező nem változik.`, r`$\frac{2}{7} + \frac{3}{7} = \frac{5}{7}$`, 'tört'),
  f('a-num-tortek', 'ossz-kulonbozo', '68', 'Összeadás, kivonás különböző nevezővel', r`Előbb közös nevezőre hozzuk a törteket, azután a számlálókkal számolunk.`, r`$\frac{1}{4} + \frac{2}{3} = \frac{3}{12} + \frac{8}{12} = \frac{11}{12}$`, 'tört közös nevező'),
  f('a-frac-szorzas', 'szorzas', '68', 'Tört szorzása törttel', r`$\dfrac{a}{b} \cdot \dfrac{c}{d} = \dfrac{a \cdot c}{b \cdot d}$`, r`$\frac{2}{3} \cdot \frac{5}{7} = \frac{10}{21}$`, 'számláló nevező szorzat'),
  f('a-frac-szorzas', 'osztas-tort', '68', 'Osztás törttel', r`Az osztó reciprokával szorzunk: $\dfrac{a}{b} : \dfrac{c}{d} = \dfrac{a}{b} \cdot \dfrac{d}{c}$`, r`$\frac{3}{4} : \frac{2}{5} = \frac{3}{4} \cdot \frac{5}{2} = \frac{15}{8}$`, 'reciprok hányados'),
  f('a-frac-tortresz', 'tortresz', '468', 'Egy szám törtrésze', r`Osztunk a nevezővel, szorzunk a számlálóval.`, r`A 24 háromnegyede: $24 : 4 \cdot 3 = 18$.`, 'törtrész kiszámítása'),
  f('a-frac-tortresz', 'egesz', '468', 'Az egész a törtrészből', r`Osztunk a számlálóval (ez 1 rész), szorzunk a nevezővel.`, r`Ha egy szám $\frac{2}{5}$ része 12, akkor a szám $12 : 2 \cdot 5 = 30$.`, 'visszafelé következtetés törtrész'),
  f('a-frac-tizedes', 'tizedes-10', '68', 'Szorzás és osztás 10-zel, 100-zal, 1000-rel', r`Szorzásnál a tizedesvessző annyi hellyel megy jobbra, ahány nulla van, osztásnál ugyanannyival balra.`, r`$3{,}45 \cdot 100 = 345$ és $3{,}45 : 10 = 0{,}345$`, 'tizedesvessző tizedes tört'),
  f('a-frac-tizedes', 'tizedes-szorzas', '68', 'Tizedes törtek szorzása', r`Vessző nélkül szorzunk, majd a szorzatban annyi tizedesjegyet jelölünk, amennyi a két tényezőben együtt van.`, r`$0{,}3 \cdot 0{,}12 = 0{,}036$, mert $3 \cdot 12 = 36$, és $1 + 2 = 3$ tizedesjegy kell.`, 'tizedesvessző tizedesjegy'),
  f('a-frac-tizedes', 'tizedes-osztas', '68', 'Osztás tizedes törttel', r`Az osztandót és az osztót is megszorozzuk 10-zel (100-zal), hogy az osztó egész legyen.`, r`$4{,}2 : 0{,}6 = 42 : 6 = 7$`, 'tizedesvessző hányados'),
  f('a-frac-atvaltas', 'nevezetes-tort', '68', 'Gyakori törtek tizedes tört alakja', r`$\frac{1}{2} = 0{,}5$; $\frac{1}{4} = 0{,}25$; $\frac{3}{4} = 0{,}75$; $\frac{1}{5} = 0{,}2$; $\frac{1}{8} = 0{,}125$; $\frac{1}{10} = 0{,}1$`, r`$\frac{3}{5} = 3 \cdot 0{,}2 = 0{,}6$`, 'átváltás'),
  f('a-frac-atvaltas', 'veges', '8', 'Mikor véges egy tört tizedes alakja?', r`Ha a tovább már nem egyszerűsíthető tört nevezőjének nincs más prímosztója, csak a 2 és az 5.`, r`$\frac{7}{40}$ véges, mert $40 = 2^3 \cdot 5$; $\frac{5}{6}$ végtelen szakaszos, mert $6 = 2 \cdot 3$.`, 'szakaszos tizedes tört végtelen'),
  f('a-frac-osszetett', 'emeletes', '8', 'Emeletes tört', r`A fő törtvonal osztást jelent, ezért az alsó tört reciprokával szorzunk.`, r`$\dfrac{\;\frac{2}{3}\;}{\frac{4}{9}} = \frac{2}{3} \cdot \frac{9}{4} = \frac{3}{2}$`, 'osztás reciprok összetett tört'),

  // ── 3. Számelmélet és számok ──
  f('a-num-helyiertek', 'valodi', '46', 'Alaki, helyi és valódi érték', r`valódi érték = alaki érték · helyi érték`, r`A 4725-ben a 7 alaki értéke 7, helyi értéke 100, valódi értéke $7 \cdot 100 = 700$.`, 'számjegy százasok'),
  f('a-num-helyiertek', 'felirasi', '8', 'Két- és háromjegyű szám felírása számjegyekkel', r`$\overline{ab} = 10a + b$ és $\overline{abc} = 100a + 10b + c$`, r`$\overline{ab} - \overline{ba} = (10a + b) - (10b + a) = 9 \cdot (a - b)$, például $52 - 25 = 27 = 9 \cdot 3$.`, 'számjegyek felcserélése'),
  f('a-num-kerekites', 'kerekites', '468', 'Kerekítés', r`A kerekítés helye utáni számjegy dönt: 0, 1, 2, 3, 4 esetén lefelé, 5, 6, 7, 8, 9 esetén felfelé kerekítünk.`, r`3746 százasokra kerekítve 3700, tízesekre kerekítve 3750.`, 'kerekítés tízesekre százasokra'),
  f('a-num-kerekites', 'hatarok', '468', 'Mely egész számok kerekített értéke?', r`Tízesekre kerekítve 80 lesz: 75, 76, …, 84. Százasokra kerekítve 300 lesz: 250, 251, …, 349.`, r`A legnagyobb egész szám, amelynek százasokra kerekített értéke 300, a 349.`, 'legkisebb legnagyobb kerekített érték'),
  f('a-num-muveletek', 'sorrend-muvelet', '46', 'Műveleti sorrend', r`Először a zárójel, azután a szorzás és az osztás balról jobbra, végül az összeadás és a kivonás balról jobbra.`, r`$20 - 12 : 4 \cdot 2 = 20 - 6 = 14$`, 'zárójel szorzás osztás'),
  f('a-num-muveletek', 'sorrend-hatvany', '8', 'Műveleti sorrend', r`Először a zárójel, azután a hatványozás, majd a szorzás és az osztás balról jobbra, végül az összeadás és a kivonás balról jobbra.`, r`$2 + 3 \cdot 2^3 = 2 + 3 \cdot 8 = 26$`, 'zárójel hatvány szorzás osztás'),
  f('a-num-muveletek', 'maradekos', '468', 'A maradékos osztás ellenőrzése', r`osztandó = osztó · hányados + maradék; a maradék mindig kisebb az osztónál`, r`$47 : 6 = 7$, maradék 5, mert $6 \cdot 7 + 5 = 47$.`, 'maradék hányados'),
  f('a-num-muveletek', 'negativ', '68', 'Negatív szám hozzáadása és elvétele', r`$a + (-b) = a - b$ és $a - (-b) = a + b$`, r`$5 + (-8) = -3$ és $5 - (-8) = 13$`, 'előjel egész számok'),
  f('a-num-muveletek', 'elojel', '8', 'Előjelszabály szorzásnál és osztásnál', r`Egyforma előjelek: az eredmény pozitív. Különböző előjelek: az eredmény negatív.`, r`$(-3) \cdot (-4) = 12$ és $(-12) : 4 = -3$`, 'negatív szorzás osztás'),
  f('a-num-oszthatosag', 'oszt-2-5-10', '468', 'Oszthatóság 2-vel, 5-tel, 10-zel', r`Az utolsó számjegy dönt. 2-vel: 0, 2, 4, 6, 8; 5-tel: 0 vagy 5; 10-zel: 0.`, r`A 370 mindhárommal osztható, a 375 ezek közül csak 5-tel.`, 'páros páratlan'),
  f('a-num-oszthatosag', 'oszt-3-9', '68', 'Oszthatóság 3-mal és 9-cel', r`A számjegyek összegének kell oszthatónak lennie 3-mal, illetve 9-cel.`, r`A 471 osztható 3-mal, mert $4 + 7 + 1 = 12$; 9-cel nem osztható.`, 'számjegyek összege'),
  f('a-num-oszthatosag', 'oszt-4-25', '68', 'Oszthatóság 4-gyel, 25-tel, 100-zal', r`Az utolsó két számjegyből álló szám dönt.`, r`Az 1316 osztható 4-gyel, mert a 16 osztható 4-gyel.`, 'utolsó két számjegy'),
  f('a-num-oszthatosag', 'oszt-6', '68', 'Oszthatóság 6-tal', r`A szám páros, és 3-mal is osztható.`, r`A 132 osztható 6-tal: páros, és $1 + 3 + 2 = 6$.`, 'összetett oszthatóság'),
  f('a-num-oszthatosag', 'oszt-8', '8', 'Oszthatóság 8-cal', r`Az utolsó három számjegyből álló szám dönt.`, r`Az 5120 osztható 8-cal, mert $120 = 8 \cdot 15$.`, 'utolsó három számjegy'),
  f('a-num-oszthatosag', 'oszt-osszetett', '8', 'Összetett oszthatóság (12, 15, 18, 36, 45)', r`Két olyan tényezőre bontunk, amelyeknek csak az 1 a közös osztójuk: $12 = 3 \cdot 4$, $15 = 3 \cdot 5$, $18 = 2 \cdot 9$, $36 = 4 \cdot 9$, $45 = 5 \cdot 9$.`, r`A 18 osztható 2-vel és 6-tal, 12-vel mégsem: a $12 = 2 \cdot 6$ felbontás itt nem használható.`, 'relatív prím'),
  f('a-num-oszto', 'osztoparok', '468', 'Az összes osztó megkeresése párokban', r`Olyan számpárokat keresünk, amelyek szorzata a szám. Az 1 és maga a szám mindig osztó.`, r`$12 = 1 \cdot 12 = 2 \cdot 6 = 3 \cdot 4$, az osztók: 1, 2, 3, 4, 6, 12.`, 'osztó többszörös'),
  f('a-num-oszto', 'negyzet-osztok', '68', 'A négyzetszámok osztói', r`Csak a négyzetszámoknak van páratlan sok osztójuk.`, r`A 16 osztói: 1, 2, 4, 8, 16, ez 5 osztó.`, 'osztók száma'),
  f('a-num-prim', 'prim', '68', 'Prímszám', r`Pontosan két pozitív osztója van: az 1 és önmaga. Az 1 nem prím, a 2 az egyetlen páros prím.`, r`A 9 nem prím, mert 3-mal is osztható.`, 'törzsszám összetett szám'),
  f('a-num-prim', 'primek', '68', 'Prímszámok 50-ig', r`2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47`, r`Gyakori tévedés: $27 = 3 \cdot 9$, $39 = 3 \cdot 13$ és $49 = 7 \cdot 7$ nem prím.`, 'törzsszám lista'),
  f('a-num-felbontas', 'felbontas', '68', 'Prímtényezős felbontás', r`Minden összetett szám felírható prímszámok szorzataként, és a tényezők sorrendjétől eltekintve csak egyféleképpen.`, r`$60 = 2 \cdot 2 \cdot 3 \cdot 5$`, 'törzstényezős számelmélet alaptétele'),
  f('a-num-felbontas', 'osztok-szama', '8', 'Az osztók száma a felbontásból', r`Ha $n = p^a \cdot q^b$ ($p$ és $q$ különböző prímek), akkor az osztók száma $(a + 1) \cdot (b + 1)$.`, r`$72 = 2^3 \cdot 3^2$, ezért $4 \cdot 3 = 12$ osztója van.`, 'kitevő prímtényező'),
  f('a-num-lnko-lkkt', 'lnko', '68', 'Legnagyobb közös osztó', r`A közös prímtényezőket szorozzuk össze, mindegyiket annyiszor, ahányszor mindkét számban benne van.`, r`$24 = 2 \cdot 2 \cdot 2 \cdot 3$ és $36 = 2 \cdot 2 \cdot 3 \cdot 3$, így $(24; 36) = 2 \cdot 2 \cdot 3 = 12$.`, 'LNKO'),
  f('a-num-lnko-lkkt', 'lkkt', '68', 'Legkisebb közös többszörös', r`Minden előforduló prímtényezőt annyiszor veszünk, ahányszor abban a számban szerepel, amelyikben több van belőle.`, r`$[24; 36] = 2 \cdot 2 \cdot 2 \cdot 3 \cdot 3 = 72$`, 'LKKT'),
  f('a-num-lnko-lkkt', 'lnko-szor-lkkt', '8', 'Az LNKO és az LKKT kapcsolata', r`$(a; b) \cdot [a; b] = a \cdot b$`, r`$12 \cdot 72 = 864 = 24 \cdot 36$`, 'szorzat legnagyobb közös osztó legkisebb közös többszörös'),
  f('a-num-hatvanyok', 'hatvany', '68', 'A hatvány jelentése', r`$a^n$: $n$ darab $a$ szorzata; $a^1 = a$`, r`$2^5 = 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 32$ és $10^3 = 1000$`, 'alap kitevő négyzet köb'),
  f('a-num-hatvanyok', 'negyzetszamok', '68', 'Négyzetszámok 15-ig', r`$1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225$`, r`$13^2 = 169$ és $15^2 = 225$`, 'négyzet gyök'),
  f('a-num-hatvanyok', 'azonos-alap', '8', 'Azonos alapú hatványok', r`$a^m \cdot a^n = a^{m+n}$; $\ \dfrac{a^m}{a^n} = a^{m-n}$ ($a \ne 0$); $\ (a^m)^n = a^{m \cdot n}$`, r`$2^3 \cdot 2^4 = 2^7$ és $(2^3)^2 = 2^6$`, 'hatványozás azonosságai'),
  f('a-num-hatvanyok', 'szorzat-hatvany', '8', 'Szorzat és hányados hatványa', r`$(a \cdot b)^n = a^n \cdot b^n$; $\ \left(\dfrac{a}{b}\right)^n = \dfrac{a^n}{b^n}$ ($b \ne 0$)`, r`$2^4 \cdot 5^4 = 10^4 = 10\,000$`, 'hatványozás azonosságai'),
  f('a-num-hatvanyok', 'negativ-alap', '8', 'Negatív szám hatványa', r`Páros kitevőnél pozitív, páratlan kitevőnél negatív. A zárójel számít!`, r`$(-3)^2 = 9$, de $-3^2 = -9$`, 'előjel zárójel'),
  f('a-num-hatvanyok', 'normalalak', '8', 'Normálalak', r`$a \cdot 10^n$, ahol $1 \le a < 10$`, r`$45\,000 = 4{,}5 \cdot 10^4$`, 'nagy számok'),
  f('a-num-rendszerek', 'kettes', '8', 'A kettes számrendszer helyi értékei', r`$\dots,\ 32,\ 16,\ 8,\ 4,\ 2,\ 1$`, r`$1101_2 = 8 + 4 + 0 + 1 = 13$`, 'számrendszer átírás'),

  // ── 4. Algebra és szöveges feladatok ──
  f('a-alg-hianyzo-szam', 'forditott', '46', 'Hiányzó szám fordított művelettel', r`Az összeadás fordítottja a kivonás, a szorzásé az osztás. Ha az első szám hiányzik, a fordított művelettel számolunk.`, r`$\square - 17 = 25$, ezért $\square = 25 + 17 = 42$. $\ \square : 6 = 8$, ezért $\square = 8 \cdot 6 = 48$.`, 'nyitott mondat'),
  f('a-alg-hianyzo-szam', 'kivonando', '46', 'Ha a kivonandó vagy az osztó hiányzik', r`A kivonandó kivonással, az osztó osztással számolható ki.`, r`$42 - \square = 19$, ezért $\square = 42 - 19 = 23$. $\ 72 : \square = 8$, ezért $\square = 72 : 8 = 9$.`, 'nyitott mondat'),
  f('a-alg-kifejezesek', 'egynemu', '68', 'Egynemű kifejezések összevonása', r`Csak az egynemű tagok vonhatók össze, az együtthatójukat adjuk össze vagy vonjuk ki.`, r`$5a + 3b - 2a = 3a + 3b$`, 'betűs kifejezés algebra'),
  f('a-alg-zarojel', 'disztributiv', '8', 'Zárójelfelbontás és kiemelés', r`$a \cdot (b + c) = ab + ac$, visszafelé ez a kiemelés`, r`$3 \cdot (2x - 5) = 6x - 15$ és $6x - 15 = 3 \cdot (2x - 5)$`, 'disztributivitás szorzás'),
  f('a-alg-zarojel', 'minusz-zarojel', '8', 'Zárójel mínuszjel után', r`$a - (b - c) = a - b + c$: a zárójelen belül minden előjel megváltozik.`, r`$10 - (x - 4) = 10 - x + 4 = 14 - x$`, 'előjel zárójelfelbontás'),
  f('a-alg-egyenletek', 'merleg', '68', 'A mérlegelv', r`Az egyenlet két oldalával mindig ugyanazt tesszük: ugyanannyit adunk hozzá vagy veszünk el, illetve ugyanazzal a nem 0 számmal szorzunk vagy osztunk.`, r`$3x + 5 = 20$, ebből $3x = 15$, tehát $x = 5$.`, 'egyenlet megoldás'),
  f('a-alg-egyenlotlensegek', 'fordul', '8', 'Mikor fordul meg az egyenlőtlenség iránya?', r`Ha mindkét oldalt **negatív** számmal szorozzuk vagy osztjuk, a relációs jel megfordul.`, r`$-2x < 6$, ezért $x > -3$.`, 'reláció negatív szám'),
  f('a-alg-kovetkeztetes', 'visszajaro', '46', 'Hány darabot vehetek?', r`A pénzt elosztjuk egy darab árával: a hányados a darabszám, a maradék a megmaradó pénz.`, r`1000 Ft-om van, egy füzet 180 Ft: $1000 : 180 = 5$, maradék 100. Öt füzetet vehetek, és 100 Ft marad.`, 'vásárlás visszajáró pénz'),
  f('a-alg-kovetkeztetes', 'korkulonbseg', '468', 'Életkoros feladatok', r`Két ember korkülönbsége soha nem változik, az éveik összege viszont évente 2-vel nő.`, r`Ma 8 és 36 évesek: a különbség 28 év, és 10 év múlva is 28 év lesz.`, 'életkor évek múlva'),
  f('a-alg-szoveges', 'egymast-koveto', '8', 'Egymást követő számok felírása', r`Egymást követő egészek: $x,\ x + 1,\ x + 2$. Egymást követő párosak: $2x,\ 2x + 2,\ 2x + 4$.`, r`Három egymást követő egész összege 48: $3x + 3 = 48$, $x = 15$, a számok 15, 16, 17.`, 'egyenlet szöveges feladat'),
  f('a-alg-mozgas', 'svt', '68', 'Út, idő, sebesség', r`$s = v \cdot t$; $\ v = \dfrac{s}{t}$; $\ t = \dfrac{s}{v}$`, r`$60\ \frac{\text{km}}{\text{h}}$ sebességgel $2{,}5$ óra alatt $60 \cdot 2{,}5 = 150$ km.`, 'mozgás'),
  f('a-alg-mozgas', 'atlagsebesseg', '8', 'Átlagsebesség', r`$\dfrac{\text{összes út}}{\text{összes idő}}$ (nem a sebességek átlaga)`, r`100 km 1 óra alatt, majd 100 km 4 óra alatt: $200 : 5 = 40\ \frac{\text{km}}{\text{h}}$.`, 'mozgás átlag'),
  f('a-alg-mozgas', 'szembe', '68', 'Egymás felé haladók találkozása', r`A sebességek összeadódnak: idő = távolság : (a két sebesség összege)`, r`Egymástól 120 km-re vannak, egyszerre indulnak 25 és 15 $\frac{\text{km}}{\text{h}}$ sebességgel: $120 : 40 = 3$ óra múlva találkoznak.`, 'mozgás szembe'),
  f('a-alg-mozgas', 'utoleres', '8', 'Utolérés', r`A sebességek különbsége számít: idő = előny : (a két sebesség különbsége)`, r`Az előny 30 km, a sebességek 80 és 65 $\frac{\text{km}}{\text{h}}$: $30 : 15 = 2$ óra.`, 'mozgás azonos irány'),
  f('a-alg-mozgas', 'kmh-ms', '68', 'km/h és m/s átváltása', r`$1\ \dfrac{\text{m}}{\text{s}} = 3{,}6\ \dfrac{\text{km}}{\text{h}}$`, r`$72\ \frac{\text{km}}{\text{h}} = 20\ \frac{\text{m}}{\text{s}}$, mert $72 : 3{,}6 = 20$.`, 'sebesség mértékegység'),

  // ── 5. Arányosság és százalékszámítás ──
  f('a-szaz-aranyossag', 'egysegre', '468', 'Következtetés egységnyire', r`Előbb számold ki, mennyi jut 1 darabra (1 kg-ra, 1 órára), azután szorozz!`, r`3 kg alma 900 Ft. 1 kg: $900 : 3 = 300$ Ft, 5 kg: $5 \cdot 300 = 1500$ Ft.`, 'egyenes arányosság'),
  f('a-szaz-aranyossag', 'egyenes-forditott', '68', 'Egyenes és fordított arányosság', r`Egyenes: az összetartozó értékek **hányadosa** állandó. Fordított: az összetartozó értékek **szorzata** állandó.`, r`4 munkás 6 nap alatt végez, 3 munkás $4 \cdot 6 : 3 = 8$ nap alatt (fordított).`, 'munkások'),
  f('a-szaz-arany', 'aranyos-osztas', '68', 'Arányos osztás', r`1 rész = egész : (az arányszámok összege)`, r`40-et $3 : 5$ arányban osztunk: 1 rész $40 : 8 = 5$, így 15 és 25.`, 'arány rész'),
  f('a-szaz-meretarany', 'meretarany', '68', 'Méretarány', r`$1 : M$ méretaránynál: valódi hossz = térképi hossz · $M$`, r`$1 : 50\,000$-es térképen 4 cm: $4 \cdot 50\,000 = 200\,000$ cm $= 2$ km.`, 'térkép kicsinyítés'),
  f('a-szaz-meretarany', 'meretarany-terulet', '8', 'Méretarány és terület', r`$1 : M$ méretaránynál a valódi terület $M^2$-szer akkora.`, r`$1 : 100$-as alaprajzon $6\text{ cm}^2$: $6 \cdot 10\,000 = 60\,000\text{ cm}^2 = 6\text{ m}^2$.`, 'alaprajz'),
  f('a-szaz-alapok', 'szazalekertek', '68', r`Mennyi egy szám $p\%$-a?`, r`$p\%$-a: a számot elosztjuk 100-zal, majd szorozzuk $p$-vel.`, r`A 250 $12\%$-a: $250 : 100 \cdot 12 = 30$.`, 'százalékérték százalékszámítás'),
  f('a-szaz-alapok', 'szazalekalap', '68', r`Mennyi az egész (a $100\%$)?`, r`Az ismert részt elosztjuk a százalékával (ez $1\%$), majd szorozzuk 100-zal.`, r`Egy szám $15\%$-a 45. A szám: $45 : 15 \cdot 100 = 300$.`, 'százalékalap'),
  f('a-szaz-alapok', 'szazaleklab', '68', 'Hány százaléka?', r`rész : egész · 100`, r`A 12 a 48-nak $25\%$-a, mert $12 : 48 \cdot 100 = 25$.`, 'százalékláb'),
  f('a-szaz-alapok', 'nevezetes-szazalek', '68', 'Nevezetes százalékok', r`$50\% = \frac{1}{2}$; $25\% = \frac{1}{4}$; $75\% = \frac{3}{4}$; $20\% = \frac{1}{5}$; $10\% = \frac{1}{10}$; $1\% = \frac{1}{100}$`, r`A 80 $25\%$-a a negyede: 20.`, 'törtrész átváltás'),
  f('a-szaz-valtozas', 'uj-ertek', '68', 'Növelés és csökkentés', r`$p\%$-os növelés után az eredeti $(100 + p)\%$-a, csökkentés után a $(100 - p)\%$-a lesz.`, r`8000 Ft $15\%$-os árengedménnyel: $8000 \cdot 0{,}85 = 6800$ Ft.`, 'akció leértékelés áremelés szorzó'),
  f('a-szaz-valtozas', 'vissza', '68', 'Az eredeti érték visszaszámolása', r`Az új értéket **elosztjuk** a szorzóval.`, r`$20\%$-os csökkentés után 6400 Ft: eredetileg $6400 : 0{,}8 = 8000$ Ft volt.`, 'eredeti ár visszafelé'),
  f('a-szaz-valtozas', 'hany-szazalekkal', '68', 'Hány százalékkal változott?', r`változás : **eredeti** érték · 100`, r`40-ről 50-re nőtt: $10 : 40 \cdot 100 = 25$, tehát $25\%$-kal.`, 'növekedés csökkenés'),
  f('a-szaz-tobblepeses', 'ketszer', '8', 'Egymás utáni százalékos változások', r`A szorzókat **összeszorozzuk**; a százalékokat nem szabad összeadni.`, r`$+20\%$, majd $-20\%$: $1{,}2 \cdot 0{,}8 = 0{,}96$, vagyis $4\%$-os csökkenés.`, 'többszöri változás kamatos kamat'),

  // ── 6. Függvények és koordináta-rendszer ──
  f('a-fug-negyzetalo', 'legrovidebb', '468', 'Legrövidebb út négyzethálón', r`vízszintes lépések + függőleges lépések`, r`3 mezővel jobbra és 4 mezővel feljebb: legalább $3 + 4 = 7$ lépés.`, 'útvonal lépés'),
  f('a-fug-derékszogust', 'pont', '68', 'Pont koordinátái', r`$P(x;\, y)$: az első szám a vízszintes, a második a függőleges irány. Az origó: $(0;\, 0)$.`, r`$P(3;\, -2)$: az origótól 3 egység jobbra és 2 egység lefelé.`, 'koordináta-rendszer tengely'),
  f('a-fug-derékszogust', 'siknegyed', '68', 'Síknegyedek előjelei', r`I.: $(+;\,+)$, II.: $(-;\,+)$, III.: $(-;\,-)$, IV.: $(+;\,-)$`, r`A $(-5;\, 2)$ pont a II. síknegyedben van.`, 'koordináta előjel'),
  f('a-fug-derékszogust', 'felezopont', '8', 'Szakasz felezőpontja', r`$F\left(\dfrac{x_1 + x_2}{2};\ \dfrac{y_1 + y_2}{2}\right)$`, r`Az $A(-2;\, 1)$ és a $B(4;\, 5)$ felezőpontja $F(1;\, 3)$.`, 'átlag végpont'),
  f('a-fug-alakzatok', 'oldalhossz', '68', 'Vízszintes vagy függőleges szakasz hossza', r`nagyobb koordináta − kisebb koordináta`, r`Az $A(-3;\, 2)$ és a $B(5;\, 2)$ távolsága $5 - (-3) = 8$.`, 'távolság koordináta'),
  f('a-fug-alakzatok', 'befoglalo', '8', 'Rácssokszög területe', r`befoglaló téglalap területe − a kimaradó részek területe`, r`Befoglaló téglalap: $5 \cdot 4 = 20$, a kimaradó háromszögek területe 3, 4 és 5: $20 - 12 = 8$ területegység.`, 'kiegészítés koordináta-rendszer'),
  f('a-fug-grafikonok', 'ut-ido', '68', 'Idő–út grafikon', r`Vízszintes szakasz: áll. Meredekebb szakasz: gyorsabban halad.`, r`Ha 1 és 2 óra között a vonal vízszintes, akkor egy órán át pihent.`, 'grafikon mozgás'),
  f('a-fug-linearis', 'linearis', '8', 'Lineáris függvény', r`$f(x) = a \cdot x + b$, ahol $a$ a meredekség, $b$ az $y$-tengelymetszet`, r`$f(x) = 2x - 3$: a $(0;\, -3)$ pontban metszi az $y$-tengelyt, és 1-et jobbra lépve 2-t emelkedik.`, 'egyenes grafikon'),
  f('a-fug-linearis', 'meredekseg', '8', 'Meredekség két pontból', r`$a = \dfrac{y_2 - y_1}{x_2 - x_1}$`, r`$(1;\, 2)$ és $(4;\, 8)$: $a = \dfrac{8 - 2}{4 - 1} = 2$.`, 'lineáris függvény'),
  f('a-fug-linearis', 'zerushely', '8', 'Zérushely', r`Az az $x$, amelyre $f(x) = 0$; itt metszi a grafikon az $x$-tengelyt.`, r`$f(x) = 2x - 6$: $\ 2x - 6 = 0$, ezért a zérushely $x = 3$.`, 'lineáris függvény tengelymetszet'),

  // ── 7. Geometriai alakzatok ──
  f('a-geo-alapfogalmak', 'parhuzamos-meroleges', '468', 'Párhuzamos és merőleges egyenesek', r`A párhuzamos egyenesek egy síkban vannak, és soha nem metszik egymást. A merőleges egyenesek derékszögben metszik egymást.`, r`A téglalap szemközti oldalai párhuzamosak, a szomszédosak merőlegesek egymásra.`, 'egyenes derékszög'),
  f('a-geo-alapfogalmak', 'tavolsag', '68', 'Pont és egyenes távolsága', r`A pontból az egyenesre húzott **merőleges** szakasz hossza; ez a legrövidebb út.`, r`Két párhuzamos egyenes távolsága is a rájuk merőleges szakasz hossza.`, 'merőleges legrövidebb'),
  f('a-geo-szogek', 'szogfajtak', '68', 'A szögek fajtái', r`hegyesszög: $90^\circ$-nál kisebb; derékszög: $90^\circ$; tompaszög: $90^\circ$ és $180^\circ$ között; egyenesszög: $180^\circ$; teljes szög: $360^\circ$`, r`A $125^\circ$-os szög tompaszög.`, 'hegyes tompa derékszög'),
  f('a-geo-szogek', 'szogfajtak-4', '4', 'A szögek fajtái', r`A hegyesszög kisebb a derékszögnél, a tompaszög nagyobb nála, de kisebb az egyenesszögnél.`, r`3 órakor a két mutató derékszöget, 2 órakor hegyesszöget, 4 órakor tompaszöget zár be.`, 'hegyes tompa óra'),
  f('a-geo-szogek', 'csucs-mellek', '68', 'Csúcsszögek és mellékszögek', r`A csúcsszögek egyenlők. A mellékszögek összege $180^\circ$.`, r`Ha az egyik szög $35^\circ$, a csúcsszöge $35^\circ$, a mellékszöge $145^\circ$.`, 'szögpárok metsző egyenesek'),
  f('a-geo-szogek', 'parhuzamos-szogek', '8', 'Szögek párhuzamos egyeneseknél', r`Az egyállású szögek egyenlők, a váltószögek egyenlők, a társszögek összege $180^\circ$.`, r`Ha az egyik társszög $70^\circ$, a másik $110^\circ$.`, 'szögpárok egyállású váltószög kiegészítő'),
  f('a-geo-haromszogek', 'belso', '68', 'A háromszög belső szögei', r`$\alpha + \beta + \gamma = 180^\circ$`, r`Ha két szög $50^\circ$ és $60^\circ$, a harmadik $70^\circ$.`, 'szögösszeg'),
  f('a-geo-haromszogek', 'haromszog-fajtak', '46', 'Háromszögek az oldalak szerint', r`Egyenlő szárú: van két egyenlő oldala. Egyenlő oldalú (szabályos): mindhárom oldala egyenlő.`, r`Az 5, 5 és 8 cm oldalú háromszög egyenlő szárú.`, 'háromszög csoportosítás'),
  f('a-geo-haromszogek', 'egyenlo-szaru', '68', 'Az egyenlő szárú háromszög szögei', r`Az alapon fekvő két szög egyenlő: alapszög = ($180^\circ$ − szárszög) : 2`, r`Ha a szárszög $40^\circ$, az alapszögek $(180^\circ - 40^\circ) : 2 = 70^\circ$-osak.`, 'alapszög szárszög'),
  f('a-geo-haromszogek', 'kulso', '8', 'A háromszög külső szöge', r`Egyenlő a két nem mellette fekvő belső szög összegével.`, r`Ha $\alpha = 50^\circ$ és $\beta = 60^\circ$, akkor a $C$ csúcsnál lévő külső szög $110^\circ$.`, 'szögszámítás'),
  f('a-geo-haromszogek', 'egyenlotlenseg', '8', 'Háromszög-egyenlőtlenség', r`Bármely két oldal összege nagyobb a harmadiknál.`, r`3, 4 és 8 cm-es oldalakkal nincs háromszög, mert $3 + 4 < 8$.`, 'oldalak szerkeszthető'),
  f('a-geo-sikidomok', 'teglalap-negyzet', '46', 'A téglalap és a négyzet', r`A téglalap minden szöge derékszög. A négyzet olyan téglalap, amelynek minden oldala egyenlő.`, r`Minden négyzet téglalap, de nem minden téglalap négyzet.`, 'négyszög tulajdonság'),
  f('a-geo-sikidomok', 'negyszog-szog', '68', 'A négyszög belső szögeinek összege', r`$360^\circ$`, r`Ha három szög $90^\circ$, $90^\circ$ és $110^\circ$, a negyedik $70^\circ$.`, 'szögösszeg'),
  f('a-geo-sikidomok', 'sokszog-szog', '8', 'Az $n$-szög belső szögeinek összege', r`$(n - 2) \cdot 180^\circ$`, r`Hatszög: $4 \cdot 180^\circ = 720^\circ$; a szabályos hatszög egy szöge $720^\circ : 6 = 120^\circ$.`, 'sokszög szögösszeg szabályos'),
  f('a-geo-sikidomok', 'atlok', '8', 'Az $n$-szög átlóinak száma', r`$\dfrac{n \cdot (n - 3)}{2}$`, r`Nyolcszög: $8 \cdot 5 : 2 = 20$ átló.`, 'sokszög'),
  f('a-geo-kor', 'atmero', '68', 'Sugár és átmérő', r`$d = 2 \cdot r$`, r`Ha az átmérő 14 cm, a sugár 7 cm.`, 'kör húr'),
  f('a-geo-kor', 'erinto', '8', 'Az érintő és a sugár', r`Az érintő merőleges az érintési pontba húzott sugárra.`, r`Ha $PA$ az $A$ pontban érinti az $O$ középpontú kört, akkor $OAP\sphericalangle = 90^\circ$.`, 'kör érintési pont derékszög'),
  f('a-geo-kor', 'thalesz', '8', 'Thalész-tétel', r`Ha egy kör átmérőjének két végpontját összekötjük a kör egy harmadik pontjával, ott derékszög keletkezik.`, r`Ha $AB$ átmérő és $C$ a kör egy másik pontja, akkor $ACB\sphericalangle = 90^\circ$.`, 'átmérő derékszögű háromszög'),
  f('a-geo-szogszamitas', 'egyenlo-szaru-kulso', '8', 'Egyenlő szárú háromszög külső szöge a szárszögnél', r`Az alapszög kétszerese.`, r`Ha az alapszögek $24^\circ$-osak, a szárszög melletti külső szög $48^\circ$.`, 'szögszámítás lánc'),
  f('a-geo-pitagorasz', 'pitagorasz', '8', 'Pitagorasz-tétel', r`$a^2 + b^2 = c^2$, ahol $a$ és $b$ a két befogó, $c$ az átfogó`, r`A befogók 6 és 8 cm: $c = \sqrt{36 + 64} = 10$ cm.`, 'derékszögű háromszög'),
  f('a-geo-pitagorasz', 'befogo', '8', 'Befogó kiszámítása', r`$a = \sqrt{c^2 - b^2}$`, r`Az átfogó 13 cm, az egyik befogó 5 cm: a másik $\sqrt{169 - 25} = 12$ cm.`, 'Pitagorasz derékszögű háromszög átfogó'),
  f('a-geo-pitagorasz', 'szamharmasok', '8', 'Pitagoraszi számhármasok', r`$3, 4, 5$; $\ 5, 12, 13$; $\ 8, 15, 17$ és ezek többszörösei`, r`$9, 12, 15$ a $3, 4, 5$ háromszorosa.`, 'derékszögű háromszög'),

  // ── 8. Geometriai transzformációk ──
  f('a-trans-tengelyes', 'tengelyek', '468', 'Szimmetriatengelyek száma', r`téglalap: 2; négyzet: 4; szabályos háromszög: 3; kör: végtelen sok`, r`A téglalap átlója nem szimmetriatengely (kivéve, ha a téglalap négyzet).`, 'tükörtengely szimmetria'),
  f('a-trans-tengelyes', 'tukorkep', '468', 'A tükörkép helye', r`A pont és a képe ugyanolyan messze van a tengelytől, csak a másik oldalon.`, r`Ha a pont 3 négyzetre van balra a függőleges tengelytől, a képe 3 négyzetre van jobbra.`, 'tengelyes tükrözés'),
  f('a-trans-eltolas', 'eltolas', '468', 'Eltolás', r`Minden pont ugyanannyit mozdul ugyanabba az irányba. A pont és a képe közötti lépést kell leolvasni.`, r`Ha $A$-tól $A'$-ig 5 lépés jobbra és 1 fel, akkor minden csúcs ennyit mozdul.`, 'vektor'),
  f('a-trans-kozeppontos', 'kozeppontos', '8', 'Középpontos tükrözés', r`Az $O$ középpont felezi a pontot és a képét összekötő szakaszt. Ugyanaz, mint az $O$ körüli $180^\circ$-os forgatás.`, r`Ha $OA = 4$ cm, akkor $OA' = 4$ cm, az ellenkező irányban.`, 'középpontos szimmetria'),
  f('a-trans-kozeppontos', 'paralelogramma-tul', '8', 'A paralelogramma tulajdonságai', r`A szemközti oldalak és a szemközti szögek egyenlők, a szomszédos szögek összege $180^\circ$, az átlók felezik egymást.`, r`Ha az egyik szög $65^\circ$, a többi sorban $115^\circ$, $65^\circ$ és $115^\circ$.`, 'középpontos szimmetria négyszög'),
  f('a-trans-forgatas', 'szabalyos', '8', 'Szabályos $n$-szög forgatása önmagába', r`A legkisebb szög: $360^\circ : n$`, r`Szabályos ötszög: $360^\circ : 5 = 72^\circ$.`, 'forgásszimmetria sokszög'),
  f('a-trans-egybevagóság', 'nagyitas', '68', 'Nagyítás és kicsinyítés', r`Minden hossz ugyanannyiszorosára változik, a szögek nem változnak.`, r`Egy 3 cm × 5 cm-es kép 2-szeres nagyítása 6 cm × 10 cm-es.`, 'arány hasonlóság'),
  f('a-trans-egybevagóság', 'nagyitas-terulet', '8', 'Nagyítás és terület', r`$\lambda$-szoros nagyításnál a kerület $\lambda$-szoros, a terület $\lambda^2$-szeres.`, r`3-szoros nagyításnál a terület $3^2 = 9$-szeres.`, 'hasonlóság aránya'),
  f('a-trans-koordinata', 'tukrozes-koord', '8', 'Tükrözések a koordináta-rendszerben', r`Az $(x;\, y)$ pont képe az $x$-tengelyre tükrözve $(x;\, -y)$, az $y$-tengelyre $(-x;\, y)$, az origóra $(-x;\, -y)$.`, r`A $(3;\, -2)$ képe az $y$-tengelyre tükrözve $(-3;\, -2)$.`, 'tengely origó koordináta'),

  // ── 9. Háromszögek nevezetes vonalai ──
  f('a-hvon-felezo-meroleges', 'felezo-meroleges', '68', 'A szakaszfelező merőleges', r`Minden pontja egyenlő távol van a szakasz két végpontjától.`, r`Ha $P$ rajta van az $AB$ felezőmerőlegesén és $PA = 7$ cm, akkor $PB = 7$ cm.`, 'egyenlő távolság'),
  f('a-hvon-felezo-meroleges', 'koreirt', '8', 'A köré írt kör középpontja', r`Az oldalfelező merőlegesek metszéspontja; mindhárom csúcstól egyenlő távol van.`, r`Derékszögű háromszögben ez az átfogó felezőpontja.`, 'köréírt kör háromszög'),
  f('a-hvon-szogfelezo', 'szogfelezo', '68', 'Szögfelező', r`A szöget két egyenlő részre osztja.`, r`A $70^\circ$-os szög felezője mindkét szárral $35^\circ$-os szöget zár be.`, 'szög fele'),
  f('a-hvon-szogfelezo', 'beirt', '8', 'A beírt kör középpontja', r`A belső szögfelezők metszéspontja; mindhárom oldaltól egyenlő távol van.`, r`A 3, 4 és 5 cm oldalú háromszög beírt körének sugara 1 cm, a középpontja mindhárom oldaltól 1 cm-re van.`, 'beírt kör háromszög'),
  f('a-hvon-nevezetes', 'magassag', '68', 'A háromszög magassága', r`A csúcsból a szemközti oldal egyenesére húzott **merőleges** szakasz.`, r`Tompaszögű háromszögben két magasság a háromszögön kívül van.`, 'magasságvonal magasságpont'),
  f('a-hvon-sulyvonal', 'sulypont', '8', 'A súlypont', r`A súlyvonalat $2 : 1$ arányban osztja, a csúcs felé eső rész a hosszabb.`, r`A 12 cm-es súlyvonalon a súlypont 8 cm-re van a csúcstól.`, 'súlyvonal harmadolás'),
  f('a-hvon-sulyvonal', 'sulyvonal-terulet', '8', 'A súlyvonal és a terület', r`A súlyvonal két egyenlő területű részre osztja a háromszöget.`, r`Ha a háromszög területe $30\text{ cm}^2$, mindkét rész $15\text{ cm}^2$.`, 'felezés'),
  f('a-hvon-kozepvonal', 'kozepvonal', '8', 'A háromszög középvonala', r`Két oldal felezőpontját köti össze; párhuzamos a harmadik oldallal, és **fele** olyan hosszú.`, r`Ha $AB = 18$ cm, a vele párhuzamos középvonal 9 cm.`, 'felezőpont párhuzamos'),
  f('a-hvon-kulonleges', 'atfogo-sulyvonal', '8', 'Súlyvonal a derékszögű csúcsból', r`Fele olyan hosszú, mint az átfogó.`, r`Ha az átfogó 10 cm, a súlyvonal 5 cm.`, 'derékszögű háromszög Thalész'),
  f('a-hvon-kulonleges', 'egyenlo-szaru-vonalak', '8', 'Egybeeső vonalak egyenlő szárú háromszögben', r`A szárak közös csúcsából induló magasság, súlyvonal és szögfelező ugyanaz a szakasz.`, r`Ezért az alaphoz tartozó magasság felezi az alapot és a szárszöget is.`, 'szimmetriatengely'),

  // ── 10. Mérés, terület és térfogat ──
  f('a-mer-mertkegységek', 'hossz', '468', 'A hosszúság mértékegységei', r`1 km = 1000 m; 1 m = 10 dm = 100 cm = 1000 mm; 1 dm = 10 cm; 1 cm = 10 mm`, r`3 m 5 cm = 305 cm`, 'átváltás méter kilométer centiméter'),
  f('a-mer-mertkegységek', 'tomeg', '468', 'A tömeg mértékegységei', r`1 t = 1000 kg; 1 kg = 100 dkg = 1000 g; 1 dkg = 10 g`, r`2 kg 30 dkg = 230 dkg`, 'átváltás kilogramm tonna gramm'),
  f('a-mer-mertkegységek', 'urtartalom', '468', 'Az űrtartalom mértékegységei', r`1 hl = 100 l; 1 l = 10 dl = 100 cl = 1000 ml; 1 dl = 100 ml`, r`1 l 5 dl = 15 dl = 1500 ml`, 'átváltás liter hektoliter deciliter'),
  f('a-mer-ido', 'ido', '468', 'Az idő mértékegységei', r`1 hét = 7 nap; 1 nap = 24 óra; 1 óra = 60 perc; 1 perc = 60 másodperc`, r`135 perc = 2 óra 15 perc`, 'átváltás óra perc'),
  f('a-mer-ido', 'ora-tort', '68', 'Az óra törtrésze percben', r`Az óra törtrészét 60-nal szorozzuk.`, r`$\frac{3}{4}$ óra = 45 perc; $1{,}4$ óra = 1 óra 24 perc, mert $0{,}4 \cdot 60 = 24$.`, 'tizedes óra perc'),
  f('a-mer-terulet-terfogat-egysegek', 'terulet-egyseg', '68', 'A terület mértékegységei', r`A szomszédos egységek váltószáma 100: $1\text{ m}^2 = 100\text{ dm}^2$, $1\text{ dm}^2 = 100\text{ cm}^2$, $1\text{ cm}^2 = 100\text{ mm}^2$`, r`$2{,}5\text{ m}^2 = 250\text{ dm}^2$`, 'átváltás négyzetméter'),
  f('a-mer-terulet-terfogat-egysegek', 'hektar', '8', 'Hektár és négyzetkilométer', r`$1\text{ ha} = 10\,000\text{ m}^2$; $\ 1\text{ km}^2 = 100\text{ ha}$`, r`Egy 200 m × 150 m-es föld: $30\,000\text{ m}^2 = 3\text{ ha}$.`, 'terület átváltás'),
  f('a-mer-terulet-terfogat-egysegek', 'terfogat-egyseg', '68', 'A térfogat mértékegységei', r`A szomszédos egységek váltószáma 1000: $1\text{ m}^3 = 1000\text{ dm}^3$, $1\text{ dm}^3 = 1000\text{ cm}^3$; $\ 1\text{ dm}^3 = 1$ liter`, r`$0{,}2\text{ m}^3 = 200\text{ dm}^3 = 200$ liter`, 'átváltás köbméter liter'),
  f('a-mer-kerulet-terulet', 'teglalap', '468', 'A téglalap kerülete és területe', r`$K = 2 \cdot (a + b)$; $\ T = a \cdot b$`, r`$a = 6$ cm, $b = 4$ cm: $K = 20$ cm, $T = 24\text{ cm}^2$.`, 'kerület terület'),
  f('a-mer-kerulet-terulet', 'negyzet', '468', 'A négyzet kerülete és területe', r`$K = 4 \cdot a$; $\ T = a \cdot a$`, r`$a = 5$ cm: $K = 20$ cm, $T = 25\text{ cm}^2$.`, 'kerület terület'),
  f('a-mer-sikidomok', 'haromszog', '8', 'A háromszög területe', r`$T = \dfrac{a \cdot m_a}{2}$, ahol $m_a$ az $a$ oldalhoz tartozó magasság`, r`$a = 10$ cm, $m_a = 6$ cm: $T = 30\text{ cm}^2$.`, 'magasság alap'),
  f('a-mer-sikidomok', 'derekszogu', '8', 'A derékszögű háromszög területe', r`$T = \dfrac{a \cdot b}{2}$, ahol $a$ és $b$ a két befogó`, r`A befogók 6 és 8 cm: $T = 24\text{ cm}^2$.`, 'befogó'),
  f('a-mer-sikidomok', 'paralelogramma', '8', 'A paralelogramma területe', r`$T = a \cdot m_a$`, r`$a = 9$ cm, $m_a = 4$ cm: $T = 36\text{ cm}^2$.`, 'magasság'),
  f('a-mer-sikidomok', 'trapez', '8', 'A trapéz területe', r`$T = \dfrac{(a + c) \cdot m}{2}$, ahol $a$ és $c$ a két párhuzamos oldal`, r`$a = 10$ cm, $c = 6$ cm, $m = 5$ cm: $T = 40\text{ cm}^2$.`, 'alap magasság'),
  f('a-mer-sikidomok', 'deltoid', '8', 'A deltoid és a rombusz területe', r`$T = \dfrac{e \cdot f}{2}$, ahol $e$ és $f$ a két átló`, r`$e = 8$ cm, $f = 5$ cm: $T = 20\text{ cm}^2$.`, 'átló merőleges'),
  f('a-mer-kor', 'kor-kerulet', '8', 'A kör kerülete', r`$K = 2 \cdot r \cdot \pi = d \cdot \pi$, ahol $\pi \approx 3{,}14$`, r`$r = 5$ cm: $K \approx 10 \cdot 3{,}14 = 31{,}4$ cm.`, 'pi sugár átmérő'),
  f('a-mer-kor', 'kor-terulet', '8', 'A kör területe', r`$T = r^2 \cdot \pi$`, r`$r = 10$ cm: $T \approx 100 \cdot 3{,}14 = 314\text{ cm}^2$.`, 'pi sugár'),
  f('a-mer-testek', 'kocka-elek', '468', 'A kocka és a téglatest részei', r`6 lap, 12 él, 8 csúcs`, r`Egy 5 cm élű kocka élei összesen $12 \cdot 5 = 60$ cm hosszúak.`, 'test'),
  f('a-mer-testek', 'gula-hasab', '8', 'Az $n$-szög alapú hasáb és gúla részei', r`Hasáb: $n + 2$ lap, $3n$ él, $2n$ csúcs. Gúla: $n + 1$ lap, $2n$ él, $n + 1$ csúcs.`, r`Ötszög alapú hasáb: 7 lap, 15 él, 10 csúcs.`, 'test'),
  f('a-mer-teglatest', 'kiskockak', '4', 'Hány kiskocka fér a dobozba?', r`egy réteg kiskockái · a rétegek száma`, r`Egy rétegben $5 \cdot 4 = 20$ kiskocka van, 3 rétegben $3 \cdot 20 = 60$.`, 'téglatest térfogat'),
  f('a-mer-teglatest', 'teglatest-v', '68', 'A téglatest és a kocka térfogata', r`téglatest: $V = a \cdot b \cdot c$; kocka: $V = a \cdot a \cdot a$`, r`$a = 5$ cm, $b = 4$ cm, $c = 3$ cm: $V = 60\text{ cm}^3$.`, 'él'),
  f('a-mer-teglatest', 'teglatest-a', '68', 'A téglatest és a kocka felszíne', r`téglatest: $A = 2 \cdot (a \cdot b + a \cdot c + b \cdot c)$; kocka: $A = 6 \cdot a \cdot a$`, r`$a = 5$ cm, $b = 4$ cm, $c = 3$ cm: $A = 2 \cdot (20 + 15 + 12) = 94\text{ cm}^2$.`, 'lap'),
  f('a-mer-hasab-henger', 'hasab', '8', 'A hasáb térfogata és felszíne', r`$V = T_{\text{alap}} \cdot m$; $\ A = 2 \cdot T_{\text{alap}} + K_{\text{alap}} \cdot m$`, r`Az alaplap területe $6\text{ cm}^2$, kerülete 12 cm, a magasság 10 cm: $V = 60\text{ cm}^3$, $A = 12 + 120 = 132\text{ cm}^2$.`, 'palást alaplap'),
  f('a-mer-hasab-henger', 'henger', '8', 'A henger térfogata és felszíne', r`$V = r^2 \cdot \pi \cdot m$; $\ A = 2 \cdot r^2 \cdot \pi + 2 \cdot r \cdot \pi \cdot m$`, r`$r = 10$ cm, $m = 5$ cm: $V \approx 100 \cdot 3{,}14 \cdot 5 = 1570\text{ cm}^3$.`, 'palást pi'),

  // ── 11. Statisztika és valószínűség ──
  f('a-stat-adatok', 'relativ', '68', 'Relatív gyakoriság', r`gyakoriság : az összes adat száma`, r`25 dobásból 5 hatos: $5 : 25 = 0{,}2$, vagyis $20\%$.`, 'arány százalék'),
  f('a-stat-diagramok', 'kepdiagram', '46', 'Képdiagram', r`A jelmagyarázat mutatja, hány darabot jelent egy jel. A fél jel ennek a felét éri.`, r`Ha egy jel 10 könyv, akkor három és fél jel 35 könyv.`, 'jelmagyarázat'),
  f('a-stat-diagramok', 'kordiagram', '8', 'A kördiagram szögei', r`$100\%$-hoz $360^\circ$ tartozik, ezért $1\%$-hoz $3{,}6^\circ$.`, r`$25\%$-hoz $25 \cdot 3{,}6^\circ = 90^\circ$ tartozik.`, 'középponti szög százalék'),
  f('a-stat-jellemzok', 'atlag', '68', 'Átlag', r`az adatok összege : az adatok száma`, r`3, 5, 4, 4: $16 : 4 = 4$.`, 'számtani közép'),
  f('a-stat-jellemzok', 'atlag-vissza', '68', 'Az adatok összege az átlagból', r`összeg = átlag · az adatok száma`, r`4 dolgozat átlaga 4,5: a jegyek összege $4 \cdot 4{,}5 = 18$.`, 'hiányzó adat'),
  f('a-stat-jellemzok', 'modusz-terjedelem', '68', 'Módusz és terjedelem', r`Módusz: a leggyakoribb adat. Terjedelem: legnagyobb adat − legkisebb adat.`, r`2, 3, 3, 5, 9: a módusz 3, a terjedelem $9 - 2 = 7$.`, 'leggyakoribb'),
  f('a-stat-jellemzok', 'median', '8', 'Medián', r`A sorba rendezett adatok közül a középső; páros sok adatnál a két középső átlaga.`, r`1, 4, 6, 9: a medián $(4 + 6) : 2 = 5$.`, 'középső adat'),
  f('a-stat-valoszinuseg', 'valoszinuseg', '68', 'Valószínűség', r`kedvező esetek száma : összes eset száma (ha minden eset egyformán esélyes)`, r`Dobókockával páros szám: $\frac{3}{6} = \frac{1}{2}$.`, 'esély klasszikus'),
];
