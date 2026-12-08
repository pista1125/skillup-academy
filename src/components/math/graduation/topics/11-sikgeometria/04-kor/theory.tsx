import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  AnnulusSegmentFigure,
  ArcSectorFigure,
  CentralInscribedFigure,
  CirclePartsFigure,
  InscribedProofCasesFigure,
  ThalesFigure,
  TwoTangentsFigure,
  ViewingArcFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 11.4 A kör – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const korTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `A kör a középszintű érettségi **egyik leggyakoribb geometriai témája**. Az I. részben 2–3 pontos rövid kérdésként bukkan fel: középponti és kerületi szög összefüggése, Thalész-tétel, körív hossza, körcikk vagy körgyűrű területe. A II. részben gyakran **gyakorlati szöveges feladatba** csomagolják (pályaív, pizza/torta szelet, ablaktörlő, futópálya, csőkeresztmetszet), vagy derékszögű háromszöggel, Pitagorasz-tétellel, trigonometriával kapcsolják össze (húr hossza, érintőszakasz hossza). Fontos tudni, hogy a **2024-től érvényes vizsgaleírásból kikerült** a szelő- és érintőszakaszok tétele, így erre nem kell készülnöd.`,
    typicalTasks: [
      'Egy 8 cm sugarú körben a $72^\\circ$-os középponti szöghöz tartozó körív hossza és körcikk területe mennyi?',
      'Az $AB$ átmérőjű kör $C$ pontjára $\\angle CAB = 34^\\circ$. Mekkora az $\\angle ABC$ szög?',
      'Egy 6 cm sugarú kör középpontjától 10 cm-re lévő $P$ pontból érintőt húzunk a körhöz. Milyen hosszú az érintőszakasz?',
      'Egy körgyűrű külső sugara 10 cm, belső sugara 6 cm. Mennyi a körgyűrű területe?',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a középszint teljes anyaga mellett két kiemelt többlet jelenik meg: a **kerületi és középponti szögek tételének három esetes bizonyítása** (ez a szóbeli érettségin is klasszikus tétel!), valamint az **érintőszárú kerületi szög** és a **látószögkörív** fogalma, szerkesztése és alkalmazása. Az írásbeliben a körös szögszámításokat gyakran összekapcsolják húrnégyszögekkel, szinusz- és koszinusztétellel, körszelet-területtel, illetve két kör kölcsönös helyzetével (külső/belső érintés, metsző körök közös húrja). A szelő- és érintőszakaszok tétele 2024 óta emelt szinten sem szerepel a követelményekben.`,
    typicalTasks: [
      'Bizonyítsd be a kerületi és középponti szögek tételét mindhárom esetben!',
      'Szerkeszd meg az $AB = 6\\text{ cm}$ szakasz $60^\\circ$-os látószögkörívét, és indokold a szerkesztést!',
      'Egy 10 cm sugarú körben egy húr hossza $10\\sqrt{2}\\text{ cm}$. Mekkorák a két körszelet területei?',
      'Két, 9 cm és 4 cm sugarú kör kívülről érinti egymást. Mekkora a két kör közös külső érintőszakaszának hossza?',
    ],
  },
  {
    type: 'text',
    body: `A kör minden pontja **egyenlő távolságra** van egy rögzített ponttól, a középponttól. Ez az egyetlen egyszerű tulajdonság rengeteg erős geometriai következményt szül: minden sugár egyenlő, így a körben rajzolt sugarak **egyenlő szárú háromszögeket** alkotnak. A teljes lecke — a Thalész-tételtől a kerületi szögek tételének bizonyításán át a körszelet területéig — végső soron erre az egyszerű megfigyelésre épül.`,
  },

  // ── 1. A kör részei és egyenes–kör kölcsönös helyzete ──────
  { type: 'section', title: 'A kör részei és egyenes–kör kölcsönös helyzete' },
  {
    type: 'definition',
    term: 'Kör és körlap',
    body: `Az $O$ középpontú, $r > 0$ sugarú **kör (körvonal)** a sík azon pontjainak halmaza, amelyek az $O$ ponttól pontosan $r$ távolságra vannak. A **körlap** a körvonal és a belsejének egyesítése, azaz az $O$-tól legfeljebb $r$ távolságra lévő pontok halmaza.`,
  },
  {
    type: 'rule',
    title: 'A kör alapvető szakaszai és egyenesei',
    body: `- **Sugár ($r$):** a középpontot a körvonal egy pontjával összekötő szakasz (és annak hossza).
- **Húr:** a körvonal két különböző pontját összekötő szakasz.
- **Átmérő ($d = 2r$):** a középponton átmenő húr; ez a kör **leghosszabb húrja**.
- **Szelő:** olyan egyenes, amely a kört két különböző pontban metszi.
- **Érintő:** olyan egyenes, amelynek a körrel pontosan egy közös pontja van (ez az **érintési pont**).`,
  },
  {
    type: 'figure',
    figure: <CirclePartsFigure />,
    caption: 'A kör legfontosabb részei: a sugár merőleges az érintőre, és a középpontból a húrra bocsátott merőleges felezi a húrt.',
  },
  {
    type: 'rule',
    title: 'Egyenes és kör kölcsönös helyzete',
    body: `Jelölje $d$ a kör $O$ középpontjának távolságát az $e$ egyenestől, $r$ pedig a kör sugarát:

| Feltétel | Közös pontok száma | Az egyenes neve |
| :--- | :---: | :--- |
| $d > r$ | $0$ | külső egyenes (nem metszi a kört) |
| $d = r$ | $1$ | **érintő** |
| $d < r$ | $2$ | **szelő** |`,
  },
  {
    type: 'tip',
    title: 'Sugár vagy átmérő? Olvasd el kétszer!',
    body: `Az érettségi feladatok egyik klasszikus csapdája, hogy az **átmérőt** adják meg (pl. „egy 20 cm átmérőjű pizza” vagy „12 cm átmérőjű cső”), miközben minden képletben a **sugár** ($r = d / 2$) szerepel. Mielőtt bármit behelyettesítenél, mindig írd ki külön: $r = \\dots$`,
  },

  // ── 2. A kör érintője és a külső pontból húzott érintők ────
  { type: 'section', title: 'A kör érintője és a külső pontból húzott érintők' },
  {
    type: 'rule',
    title: 'Az érintő és az érintési sugár merőlegessége',
    body: `A kör bármely $T$ pontjában húzott érintő **merőleges** az érintési pontba húzott $OT$ sugárra:
$$
e \\perp OT.
$$
Megfordítva is igaz: ha egy egyenes átmegy a kör egy $T$ pontján és merőleges az $OT$ sugárra, akkor az egyenes érinti a kört a $T$ pontban.`,
  },
  {
    type: 'text',
    body: `Miért igaz ez? Az $O$ pontból az $e$ érintőre bocsátott merőleges talppontja a legközelebbi pont $O$-hoz. Mivel $e$ többi pontja a körön kívül van, azoknak az $O$-tól mért távolsága nagyobb $r$-nél; tehát a legközelebbi pont éppen az $r$ távolságra lévő $T$ érintési pont.`,
  },
  {
    type: 'rule',
    title: 'Külső pontból húzott érintőszakaszok',
    body: `Ha $P$ a körön kívüli pont, akkor $P$-ből pontosan **két érintő** húzható a körhöz ($T_1$ és $T_2$ érintési pontokkal). A tengelyes szimmetria (tengelye az $OP$ egyenes) miatt:
1. A két érintőszakasz **egyenlő hosszú**: $PT_1 = PT_2$.
2. Az $OP$ félegyenes **felezi** a két érintő által bezárt $\\angle T_1PT_2$ szöget és a $\\angle T_1OT_2$ középponti szöget is.
3. Az $OPT_1$ és $OPT_2$ háromszögek **egybevágó derékszögű háromszögek**, ezért Pitagorasz-tétellel:
$$
PT_1 = PT_2 = \\sqrt{OP^2 - r^2}.
$$`,
  },
  {
    type: 'figure',
    figure: <TwoTangentsFigure />,
    caption: 'A külső $P$ pontból húzott két érintőszakasz egyenlő hosszú, az $OT_1PT_2$ négyszög pedig szimmetrikus deltoid két szemközti derékszöggel.',
  },
  {
    type: 'tip',
    title: 'Az érintő-négyszög rejtett szöge',
    body: `Az $OT_1PT_2$ négyszögben két szög derékszög ($\\angle OT_1P = \\angle OT_2P = 90^\\circ$), ezért a másik két szög összege mindig $180^\\circ$:
$$
\\angle T_1PT_2 + \\angle T_1OT_2 = 180^\\circ.
$$
Ha például a két érintő $60^\\circ$-os szöget zár be, akkor a két érintési ponthoz tartozó középponti szög azonnal $120^\\circ$!`,
  },

  // ── 3. Húr és a húr felezőmerőlegese ───────────────────────
  { type: 'section', title: 'Húr és a húr felezőmerőlegese' },
  {
    type: 'rule',
    title: 'A húr felezőmerőlegese és a középpont',
    body: `Mivel egy $AB$ húr végpontjai egyenlő távolságra vannak a kör $O$ középpontjától ($OA = OB = r$):
- Minden húr **felezőmerőlegese átmegy a kör középpontján**.
- A középpontból a húrra bocsátott merőleges **felezi a húrt** (talppontja $F$).
- Ha a húr hossza $h$, a középpont távolsága a húrtól $m$, a kör sugara pedig $r$, akkor az $OFA$ derékszögű háromszögben:
$$
m^2 + \\left(\\frac{h}{2}\\right)^2 = r^2.
$$`,
  },
  {
    type: 'tip',
    title: 'Húrfeladat? Rajzold be a két sugarat és a merőlegest!',
    body: `Amint egy feladatban húr hossza, a húr középponttól mért távolsága és a kör sugara szerepel, azonnal kösd össze a középpontot a húr végpontjaival, és húzd meg a középpontból a húrra bocsátott merőlegest! Az $OAB$ egyenlő szárú háromszög két egybevágó derékszögű háromszögre esik szét, amelyben Pitagorasz-tétel vagy szinusz/koszinusz azonnal megoldja a feladatot.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Egy 10 cm sugarú kör középpontjától 6 cm távolságra húzunk egy húrt. Milyen hosszú a húr?`,
        options: ['$8\\text{ cm}$', '$16\\text{ cm}$', '$12\\text{ cm}$', '$2\\sqrt{136}\\text{ cm}$'],
        correct: 1,
        feedback: `A fél húr Pitagorasz-tétellel $\\sqrt{10^2 - 6^2} = \\sqrt{64} = 8\\text{ cm}$, tehát a **teljes húr** $2 \\cdot 8 = 16\\text{ cm}$.`,
      },
      {
        question: `Egy kör $O$ középpontjától 13 cm-re lévő $P$ pontból húzott érintőszakasz 12 cm hosszú. Mekkora a kör sugara?`,
        options: ['$5\\text{ cm}$', '$1\\text{ cm}$', '$\\sqrt{313}\\text{ cm}$', '$6\\text{ cm}$'],
        correct: 0,
        feedback: `Az érintő merőleges az érintési sugárra, ezért $OP = 13\\text{ cm}$ az átfogó: $r = \\sqrt{13^2 - 12^2} = \\sqrt{25} = 5\\text{ cm}$.`,
      },
      {
        question: `Egy külső $P$ pontból a körhöz húzott két érintő $50^\\circ$-os szöget zár be. Mekkora a két érintési ponthoz tartozó kisebbik középponti szög?`,
        options: ['$50^\\circ$', '$100^\\circ$', '$130^\\circ$', '$140^\\circ$'],
        correct: 2,
        feedback: `Az $OT_1PT_2$ négyszögben két szög $90^\\circ$, így a másik kettő összege $180^\\circ$: $180^\\circ - 50^\\circ = 130^\\circ$.`,
      },
    ],
  },

  // ── 4. A Thalész-tétel és megfordítása ─────────────────────
  { type: 'section', title: 'A Thalész-tétel és megfordítása' },
  {
    type: 'rule',
    title: 'Thalész-tétel',
    body: `Ha egy kör $AB$ **átmérőjének** két végpontját összekötjük a kör bármely más $C$ pontjával, akkor az $ABC$ háromszög $C$ csúcsánál lévő szöge **derékszög**:
$$
\\angle ACB = 90^\\circ.
$$
Más szóval: egy szakasz fölé (mint átmérő fölé) rajzolt kör — az $A$ és $B$ végpontok kivételével — olyan pontokból áll, amelyekből az $AB$ szakasz $90^\\circ$-os szögben látszik. Ezt a kört **Thalész-körnek** nevezzük.`,
  },
  {
    type: 'rule',
    title: 'A Thalész-tétel megfordítása',
    body: `Ha egy $ABC$ háromszögben $\\angle ACB = 90^\\circ$, akkor a $C$ csúcs rajta van az $AB$ átfogó fölé rajzolt Thalész-körön. Következmények:
- Derékszögű háromszög **köré írt körének középpontja** az átfogó felezőpontja, sugara pedig az átfogó fele: $R = \\dfrac{c}{2}$.
- Az átfogóhoz tartozó **súlyvonal** hossza egyenlő az átfogó felével: $s_c = \\dfrac{c}{2}$.`,
  },
  {
    type: 'figure',
    figure: <ThalesFigure />,
    caption: 'Thalész-tétel: az $AB$ átmérő fölé írt kör minden $C$ pontjánál derékszög keletkezik, és $OC = OA = OB = r$.',
  },
  {
    type: 'text',
    body: `**Miért igaz a Thalész-tétel?** Kösd össze az $O$ középpontot a $C$ ponttal! Mivel $OA = OB = OC = r$, az $OAC$ és az $OBC$ háromszögek **egyenlő szárúak**. Legyen $\\angle OAC = \\alpha$ és $\\angle OBC = \\beta$; ekkor $\\angle OCA = \\alpha$ és $\\angle OCB = \\beta$. Az $ABC$ háromszög belső szögeinek összege $180^\\circ$:
$$
\\alpha + (\\alpha + \\beta) + \\beta = 180^\\circ \\implies 2(\\alpha + \\beta) = 180^\\circ \\implies \\alpha + \\beta = 90^\\circ.
$$
Mivel $\\angle ACB = \\alpha + \\beta$, pontosan $90^\\circ$-ot kapunk!`,
  },
  {
    type: 'tip',
    title: 'Mikor gondolj rögtön a Thalész-tételre?',
    body: `Három jel árulja el azonnal:
1. A feladatban szerepel a kör **átmérője** és egy harmadik pont a körvonalon → máris van egy derékszögű háromszöged!
2. Derékszögű háromszög **köré írt körének sugarát** kérdezik → nem kell képlet, egyszerűen $R = c / 2$.
3. Külső $P$ pontból **érintőt kell szerkeszteni** egy $O$ középpontú körhöz → rajzolj Thalész-kört az $OP$ szakasz fölé: a két kör metszéspontjai éppen a $T_1, T_2$ érintési pontok (mert $\\angle OT_1P = 90^\\circ$).`,
  },

  // ── 5. Középponti és kerületi szög ─────────────────────────
  { type: 'section', title: 'Középponti és kerületi szög' },
  {
    type: 'definition',
    term: 'Középponti szög és kerületi szög',
    body: `- **Középponti szög:** olyan szög, amelynek csúcsa a kör $O$ középpontja, szárai pedig két sugár. Az $A$ és $B$ pontok közötti ívhez tartozó középponti szög az $\\angle AOB$.
- **Kerületi szög:** olyan szög, amelynek csúcsa a körvonal egy $C$ pontja, szárai pedig a kör két húrja ($CA$ és $CB$). Az $AB$ ívhez tartozik az a kerületi szög, amelynek csúcsa a **másik** (kiegészítő) $AB$ íven van, vagyis a szög **nyílása** néz az adott $AB$ ív felé.`,
  },
  {
    type: 'rule',
    title: 'Kerületi és középponti szögek tétele',
    body: `Egy körben az **ugyanazon ívhez** tartozó középponti szög mindig **kétszerese** a kerületi szögnek:
$$
\\beta = 2\\alpha \\qquad \\Longleftrightarrow \\qquad \\alpha = \\frac{\\beta}{2}.
$$
**Közvetlen következmények:**
1. **Egyenlő kerületi szögek:** ugyanazon az íven nyugvó (vagy egyenlő hosszú ívekhez tartozó) kerületi szögek **egyenlők**.
2. **Thalész-tétel mint speciális eset:** félkörívhez $180^\\circ$-os középponti szög tartozik, ezért a kerületi szög $180^\\circ / 2 = 90^\\circ$.
3. **Kiegészítő ívek (húrnégyszög):** egy $AB$ húr két ívre osztja a kört. Ha az egyik íven nyugvó kerületi szög $\\alpha$, akkor a **szemközti** (másik) íven nyugvó kerületi szög $180^\\circ - \\alpha$ (mivel a két középponti szög összege $360^\\circ$, így a kerületi szögek összege $180^\\circ$).`,
  },
  {
    type: 'figure',
    figure: <CentralInscribedFigure />,
    caption: 'A pirossal jelölt $AB$ ívhez tartozó középponti szög ($2\\alpha$) kétszerese bármely, ugyanerre az ívre néző kerületi szögnek ($\\alpha$).',
  },
  {
    type: 'tip',
    title: 'Mindig színezd ki az ívet, amelyre a szög néz!',
    body: `A legtöbb hiba abból adódik, hogy két szögről ránézésre azt hisszük, ugyanarra az ívre néznek, miközben az egyik a kisebbik, a másik a nagyobbik $AB$ ívre néz! Kövesd végig a szög két szárát a körvonalig, és nézd meg, **melyik ív esik a szög belsejébe**:
- Ha a két kerületi szög **ugyanarra az ívre** néz → **egyenlők** ($\\alpha = \\alpha$).
- Ha a húr **két ellentétes oldalán** van a csúcsuk → **kiegészítő szögek** ($\\alpha + \\gamma = 180^\\circ$).
- Ha a középponti szög homorú ($> 180^\\circ$), a hozzá tartozó kerületi szög tompaszög ($> 90^\\circ$).`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Egy körben az $AB$ ívhez tartozó középponti szög $116^\\circ$. Mekkora az ugyanerre az ívre néző kerületi szög?`,
        options: ['$232^\\circ$', '$58^\\circ$', '$64^\\circ$', '$116^\\circ$'],
        correct: 1,
        feedback: `A kerületi szög a középponti szög fele: $\\alpha = 116^\\circ / 2 = 58^\\circ$.`,
      },
      {
        question: `Az $AB$ húr egyik oldalán lévő $C$ pontból az $AB$ szakasz $42^\\circ$-os szögben látszik. Mekkora szögben látszik az $AB$ szakasz a körvonal másik (szemközti) $AB$ ívének egy $D$ pontjából?`,
        options: ['$42^\\circ$', '$84^\\circ$', '$138^\\circ$', '$48^\\circ$'],
        correct: 2,
        feedback: `Az $ACBD$ húrnégyszögben a szemközti szögek összege $180^\\circ$, tehát $\\angle ADB = 180^\\circ - 42^\\circ = 138^\\circ$.`,
      },
      {
        question: `Egy derékszögű háromszög befogói 6 cm és 8 cm. Mekkora a köré írt körének sugara?`,
        options: ['$10\\text{ cm}$', '$5\\text{ cm}$', '$7\\text{ cm}$', '$4\\text{ cm}$'],
        correct: 1,
        feedback: `Az átfogó $c = \\sqrt{6^2 + 8^2} = 10\\text{ cm}$. A Thalész-tétel megfordítása miatt $R = c / 2 = 5\\text{ cm}$.`,
      },
    ],
  },

  // ── 6. A kerületi és középponti szögek tételének bizonyítása (EMELT) ──
  { type: 'section', levels: EMELT, title: 'A kerületi és középponti szögek tételének bizonyítása' },
  {
    type: 'text',
    levels: EMELT,
    body: `Ez a tétel az emelt szintű szóbeli érettségi egyik **alaptétele**. A bizonyítás kulcsa két elemi eszköz: egyenlő szárú háromszögek ($OA = OB = OC = r$) és a háromszög külső szögének tétele (egy külső szög egyenlő a nem mellette fekvő két belső szög összegével). A $C$ csúcsú $\\angle ACB = \\alpha$ kerületi szög és az $O$ középpont kölcsönös helyzete szerint **három esetet** különböztetünk meg.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <InscribedProofCasesFigure />,
    caption: 'A kerületi és középponti szögek tételének három esete az $O$ középpont elhelyezkedése szerint.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'A bizonyítás három esete (szóbeli tétel)',
    body: `Jelölje $\\alpha = \\angle ACB$ a kerületi szöget és $\\beta = \\angle AOB$ az ugyanazon $AB$ ívhez tartozó középponti szöget!

**1. eset: $O$ rajta van a kerületi szög egyik szárán (pl. az $AC$ átmérőn).**
Az $OCB$ háromszög egyenlő szárú, mert $OC = OB = r$, ezért $\\angle OCB = \\angle OBC = \\alpha$. Az $\\angle AOB = \\beta$ szög az $OCB$ háromszög $O$ csúcsánál lévő **külső szöge**, tehát:
$$
\\beta = \\angle OCB + \\angle OBC = \\alpha + \\alpha = 2\\alpha.
$$

**2. eset: $O$ a kerületi szög belsejében van.**
Húzzuk meg a $C$-n és $O$-n átmenő $CD$ átmérőt! Ez a kerületi szöget $\\alpha = \\alpha_1 + \\alpha_2$, a középponti szöget pedig $\\beta = \\beta_1 + \\beta_2$ részekre bontja. Mindkét részszögre igaz az 1. eset ($\\beta_1 = 2\\alpha_1$ és $\\beta_2 = 2\\alpha_2$), ezért összeadva:
$$
\\beta = \\beta_1 + \\beta_2 = 2\\alpha_1 + 2\\alpha_2 = 2(\\alpha_1 + \\alpha_2) = 2\\alpha.
$$

**3. eset: $O$ a kerületi szög külsejében van.**
Húzzuk meg ismét a $CD$ átmérőt! Ekkor a keresett kerületi szög két olyan kerületi szög különbsége, amelyek egyik szára a $CD$ átmérő: $\\alpha = \\alpha_1 - \\alpha_2$ (ahol $\\alpha_1 = \\angle DCB$, $\\alpha_2 = \\angle DCA$). Az 1. eset szerint $\\beta_1 = 2\\alpha_1$ és $\\beta_2 = 2\\alpha_2$, így kivonva:
$$
\\beta = \\beta_1 - \\beta_2 = 2\\alpha_1 - 2\\alpha_2 = 2(\\alpha_1 - \\alpha_2) = 2\\alpha.
$$`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Szóbelin ne felejtsd el a homorú esetet sem!',
    body: `Ha az $AB$ ív nagyobb a félkörnél (homorú a középponti szög, $\\beta > 180^\\circ$), a 2. eset gondolatmenete szó szerint ugyanúgy működik: a $CD$ átmérő a homorú középponti szöget is két, $180^\\circ$-nál kisebb részre ($\\beta_1 + \\beta_2$) bontja, amelyekre az 1. eset alkalmazható. Ha ezt egy mondatban hozzáteszed a szóbelin, teljes lesz a bizonyításod!`,
  },

  // ── 7. Érintőszárú kerületi szög (EMELT) ───────────────────
  { type: 'section', levels: EMELT, title: 'Érintőszárú kerületi szög' },
  {
    type: 'definition',
    levels: EMELT,
    term: 'Érintőszárú kerületi szög',
    body: `A kör egy $A$ pontjából induló $AB$ **húr** és az $A$ pontban húzott **érintő** által bezárt szöget **érintőszárú kerületi szögnek** nevezzük. Ez a kerületi szög határesete, amikor a $C$ csúcs „rácsúszik” az $A$ végpontra.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Az érintőszárú kerületi szög tétele',
    body: `Az $AB$ húr és az $A$ pontban húzott érintő által bezárt szög **egyenlő** a szög belsejébe eső $AB$ ívhez tartozó kerületi szöggel (vagyis a hozzá tartozó középponti szög felével):
$$
\\angle(e, AB) = \\frac{\\angle AOB}{2} = \\angle ACB.
$$
**Rövid indoklás:** Ha a hegyes érintőszárú szög $\\alpha$, akkor mivel $e \\perp OA$, az $OAB$ egyenlő szárú háromszög alapon fekvő szöge $90^\\circ - \\alpha$, így a szárszög $\\angle AOB = 180^\\circ - 2(90^\\circ - \\alpha) = 2\\alpha$.`,
  },

  // ── 8. Látószögkörív (EMELT) ───────────────────────────────
  { type: 'section', levels: EMELT, title: 'Látószögkörív' },
  {
    type: 'definition',
    levels: EMELT,
    term: 'Látószögkörív',
    body: `Adott $AB$ szakasz és adott $0^\\circ < \\alpha < 180^\\circ$ szög esetén a sík azon $P$ pontjainak halmaza, amelyekből az $AB$ szakasz pontosan $\\alpha$ szögben látszik (azaz $\\angle APB = \\alpha$), **két**, az $AB$ egyenesre szimmetrikus nyílt körív ($A$ és $B$ végpontok nélkül). Ezt a két ívet az $AB$ szakasz $\\alpha$ szögű **látószögkörívének** nevezzük.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <ViewingArcFigure />,
    caption: 'Az $AB$ szakasz $\\alpha$ látószögköríve két szimmetrikus ívből áll ($A$ és $B$ nélkül). A középpontot az érintőszárú $\\alpha$ szög szárára állított merőleges és az $AB$ felezőmerőlegese metszi ki.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'A látószögkörív szerkesztése (4 lépés)',
    body: `Szerkesszük meg az $AB$ szakasz $\\alpha$ szögű látószögkörívét!
1. Mérjük fel az $A$ pontban az $AB$ szakasz egyik (pl. alsó) oldalára az $\\alpha$ szöget: kapunk egy $e$ egyenest (ez lesz a kör **érintője** $A$-ban!).
2. Állítsunk $A$-ban **merőlegest** az $e$ egyenesre (ezen rajta van a kör $O_1$ középpontja, mert $O_1A \\perp e$).
3. Szerkesszük meg az $AB$ szakasz **felezőmerőlegesét** (ezen is rajta van $O_1$, mert $O_1A = O_1B$).
4. A két merőleges metszéspontja $O_1$; rajzoljuk meg az $O_1$ középpontú, $O_1A$ sugarú körnek az $e$-vel ellentétes oldalára eső $AB$ ívét! A másik ív ennek $AB$-re vett tükörképe ($O_2$ középponttal).

*Megjegyzés:* $\\alpha < 90^\\circ$ esetén a látószögkörív **félkörnél nagyobb** ív; $\\alpha = 90^\\circ$ esetén éppen a **Thalész-kör**; $\\alpha > 90^\\circ$ esetén **félkörnél kisebb** ív.`,
  },
  {
    type: 'text',
    levels: EMELT,
    body: `**Mikor hasznos a látószögkörív?** Szerkesztési és mértani hely feladatokban: ha egy $ABC$ háromszögben adott az $AB = c$ oldal, a szemközti $\\gamma$ szög és még egy harmadik adat (például a $m_c$ magasság vagy az $s_c$ súlyvonal), akkor a $C$ csúcsot az $AB$ szakasz $\\gamma$-szögű látószögkörívének és a harmadik feltételhez tartozó ponthalmaznak (párhuzamos egyenesnek vagy körnek) a **metszéspontjaként** kapjuk meg. Emellett ha egy $P$ pont a köríven **belül** van, akkor $\\angle APB > \\alpha$; ha **kívül** van, akkor $\\angle APB < \\alpha$.`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `Az $AB = 8\\text{ cm}$ szakasz $30^\\circ$-os látószögkörívének mekkora a sugara?`,
        options: ['$4\\text{ cm}$', '$8\\text{ cm}$', '$8\\sqrt{3}\\text{ cm}$', '$4\\sqrt{3}\\text{ cm}$'],
        correct: 1,
        feedback: `A $30^\\circ$-os kerületi szöghöz $60^\\circ$-os középponti szög tartozik, ezért az $OAB$ háromszög szabályos: $r = OA = AB = 8\\text{ cm}$.`,
      },
      {
        question: `Egy kör $A$ pontjában húzott érintő és egy $AB$ húr $65^\\circ$-os hegyesszöget zár be. Mekkora a kisebbik $AB$ ívhez tartozó középponti szög?`,
        options: ['$65^\\circ$', '$115^\\circ$', '$130^\\circ$', '$32{,}5^\\circ$'],
        correct: 2,
        feedback: `Az érintőszárú kerületi szög ($65^\\circ$) a középponti szög fele, tehát $\\angle AOB = 2 \\cdot 65^\\circ = 130^\\circ$.`,
      },
    ],
  },

  // ── 9. Két kör kölcsönös helyzete ──────────────────────────
  { type: 'section', title: 'Két kör kölcsönös helyzete' },
  {
    type: 'rule',
    title: 'Két kör relatív helyzete a centrális alapján',
    body: `Legyen két kör sugara $R \\ge r$, középpontjaik távolsága (a **centrális**) pedig $d = O_1O_2$:

| Feltétel | Közös pontok | Kölcsönös helyzet |
| :--- | :---: | :--- |
| $d > R + r$ | $0$ | kívül fekszenek egymáson |
| $d = R + r$ | $1$ | **kívülről érintik egymást** |
| $R - r < d < R + r$ | $2$ | **metszik egymást** |
| $d = R - r$ ($d > 0$) | $1$ | **belülről érintik egymást** |
| $d < R - r$ | $0$ | egyik a másik belsejében van ($d = 0$: koncentrikus) |`,
  },
  {
    type: 'tip',
    title: 'Kívülről érintkező körök + közös érintő = derékszögű trapéz!',
    body: `Ha két $R$ és $r$ sugarú kör kívülről érinti egymást, a középpontjaik távolsága $d = R + r$, és az érintési pont rajta van az $O_1O_2$ szakaszon. Ha közös külső érintőt is húzunk hozzájuk, az érintési sugarakkal egy **derékszögű trapéz** keletkezik, amelynek átfogója $R + r$, egyik befogója $R - r$, így a közös külső érintőszakasz hossza:
$$
t = \\sqrt{(R + r)^2 - (R - r)^2} = 2\\sqrt{Rr}.
$$`,
  },

  // ── 10. Körív hossza és körcikk területe ───────────────────
  { type: 'section', title: 'Körív hossza és körcikk területe' },
  {
    type: 'text',
    body: `Egy teljes kör kerülete $K = 2r\\pi$ és területe $T = r^2\\pi$, és a teljes körhöz $360^\\circ$-os (radiánban $2\\pi$) középponti szög tartozik. Egy $\\alpha$ középponti szögű **körív** és **körcikk** egyszerűen a teljes kör **$\\dfrac{\\alpha}{360^\\circ}$-ad része** — nem is kell bemagolni a képleteket, mert egyenes arányosságból azonnal leírhatók.`,
  },
  {
    type: 'rule',
    title: 'Körív hossza, körcikk területe és kerülete',
    body: `**Fokban megadott $\\alpha$ középponti szög esetén:**
$$
i = 2r\\pi \\cdot \\frac{\\alpha}{360^\\circ} = \\frac{r\\pi\\alpha}{180^\\circ}, \\qquad T_{\\text{cikk}} = r^2\\pi \\cdot \\frac{\\alpha}{360^\\circ}.
$$

**Radiánban megadott $\\alpha$ középponti szög esetén** ($180^\\circ = \\pi\\text{ rad}$):
$$
i = r \\cdot \\alpha, \\qquad T_{\\text{cikk}} = \\frac{1}{2}r^2\\alpha.
$$

**Ívhosszból közvetlenül (szög nélkül is!):**
$$
T_{\\text{cikk}} = \\frac{r \\cdot i}{2}.
$$

**A körcikk kerülete** (ne hagyd le a két sugarat!):
$$
K_{\\text{cikk}} = i + 2r.
$$`,
  },
  {
    type: 'figure',
    figure: <ArcSectorFigure />,
    caption: 'A körív hossza és a körcikk területe egyaránt egyenesen arányos az $\\alpha$ középponti szöggel; radiánban a képletek különösen rövidek.',
  },
  {
    type: 'tip',
    title: 'A T = r·i / 2 „háromszög-trükk”',
    body: `A körcikk területe ($T = \\frac{r \\cdot i}{2}$) pontosan olyan alakú, mint egy háromszög területe ($\\frac{\\text{alap} \\cdot \\text{magasság}}{2}$), ahol az „alap” az $i$ ívhossz, a „magasság” pedig az $r$ sugár! Ha egy feladatban $r$ és $i$ adott (vagy $T$ és $r$ adott, és $i$-t keresed), ezzel a képlettel az $\\alpha$ szög kiszámolása nélkül, egyetlen lépésben megkapod a választ.`,
  },
  {
    type: 'text',
    body: `**Nevezetes szögek fokban és radiánban (gyors átváltás):**

| Fok ($^\\circ$) | $30^\\circ$ | $45^\\circ$ | $60^\\circ$ | $90^\\circ$ | $120^\\circ$ | $180^\\circ$ | $360^\\circ$ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Radián** | $\\frac{\\pi}{6}$ | $\\frac{\\pi}{4}$ | $\\frac{\\pi}{3}$ | $\\frac{\\pi}{2}$ | $\\frac{2\\pi}{3}$ | $\\pi$ | $2\\pi$ |
| **Kör része** | $\\frac{1}{12}$ | $\\frac{1}{8}$ | $\\frac{1}{6}$ | $\\frac{1}{4}$ | $\\frac{1}{3}$ | $\\frac{1}{2}$ | $1$ |`,
  },

  // ── 11. Körszelet és körgyűrű ──────────────────────────────
  { type: 'section', title: 'Körszelet és körgyűrű' },
  {
    type: 'rule',
    title: 'Körgyűrű területe és kerülete',
    body: `Két közös középpontú (koncentrikus), $R > r$ sugarú kör közötti tartomány a **körgyűrű**. Területe a nagy és a kis körlap területének különbsége:
$$
T_{\\text{gyűrű}} = R^2\\pi - r^2\\pi = \\pi(R^2 - r^2) = \\pi(R - r)(R + r).
$$
Határvonala a két körvonal együtt, ezért kerülete: $K_{\\text{gyűrű}} = 2\\pi(R + r)$.`,
  },
  {
    type: 'rule',
    title: 'Körszelet területe',
    body: `Egy körív és a végpontjait összekötő húr által határolt síkidom a **körszelet**.
- **Félkörnél kisebb körszelet** ($\\alpha < 180^\\circ$): a körcikkből kivonjuk az $OAB$ egyenlő szárú háromszög területét:
$$
T_{\\text{szelet}} = T_{\\text{cikk}} - T_{\\triangle OAB} = r^2\\pi \\cdot \\frac{\\alpha}{360^\\circ} - \\frac{1}{2}r^2\\sin\\alpha.
$$
Radiánban még szebb: $T_{\\text{szelet}} = \\dfrac{r^2}{2}(\\alpha - \\sin\\alpha)$.
- **Félkörnél nagyobb körszelet** ($\\alpha > 180^\\circ$): vagy $T_{\\text{kör}} - T_{\\text{kis szelet}}$, vagy a nagy körcikkhez **hozzáadjuk** az $OAB$ háromszög területét.`,
  },
  {
    type: 'figure',
    figure: <AnnulusSegmentFigure />,
    caption: 'Körgyűrűnél két körlap különbségét ($\\pi(R^2 - r^2)$), körszeletnél a körcikk és a középponti háromszög különbségét számoljuk.',
  },
  {
    type: 'tip',
    title: 'Vigyázz a (R − r)² csapdára!',
    body: `A körgyűrű területe **SOHA** nem $\\pi(R - r)^2$! Például $R = 5$, $r = 3$ esetén $\\pi(5^2 - 3^2) = 16\\pi$, míg $\\pi(5 - 3)^2 = 4\\pi$ — négyszeres eltérés! Mindig előbb emelj négyzetre, és utána vonj ki: $\\pi(R^2 - r^2)$.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Egy 12 cm sugarú körben mekkora a $60^\\circ$-os középponti szöghöz tartozó körív hossza?`,
        options: ['$2\\pi\\text{ cm}$', '$4\\pi\\text{ cm}$', '$6\\pi\\text{ cm}$', '$24\\pi\\text{ cm}$'],
        correct: 1,
        feedback: `A $60^\\circ$ a teljes kör $\\frac{1}{6}$-od része, így $i = 2 \\cdot 12\\pi \\cdot \\frac{1}{6} = 4\\pi\\text{ cm}$.`,
      },
      {
        question: `Egy körcikk sugara 10 cm, ívhossza 7 cm. Mekkora a körcikk területe?`,
        options: ['$70\\text{ cm}^2$', '$35\\text{ cm}^2$', '$35\\pi\\text{ cm}^2$', '$17\\text{ cm}^2$'],
        correct: 1,
        feedback: `A $T = \\frac{r \\cdot i}{2}$ képlettel: $T = \\frac{10 \\cdot 7}{2} = 35\\text{ cm}^2$ (itt már nincs $\\pi$, mert az ívhossz önmagában 7 cm!).`,
      },
      {
        question: `Egy 6 cm sugarú kör $90^\\circ$-os körcikkének mennyi a **kerülete**?`,
        options: ['$3\\pi\\text{ cm}$', '$(3\\pi + 6)\\text{ cm}$', '$(3\\pi + 12)\\text{ cm}$', '$9\\pi\\text{ cm}$'],
        correct: 2,
        feedback: `Az ívhossz $i = 2 \\cdot 6\\pi \\cdot \\frac{1}{4} = 3\\pi\\text{ cm}$, a kerülethez hozzá kell adni a két sugarat ($2r = 12\\text{ cm}$): $K = (3\\pi + 12)\\text{ cm}$.`,
      },
      {
        question: `Egy körgyűrű külső sugara 10 cm, belső sugara 8 cm. Mekkora a területe?`,
        options: ['$4\\pi\\text{ cm}^2$', '$36\\pi\\text{ cm}^2$', '$18\\pi\\text{ cm}^2$', '$2\\pi\\text{ cm}^2$'],
        correct: 1,
        feedback: `$T = \\pi(R^2 - r^2) = \\pi(100 - 64) = 36\\pi\\text{ cm}^2$. (A $4\\pi$ a hibás $\\pi(10 - 8)^2$ számolás!)`,
      },
      {
        question: `Egy 6 cm sugarú körben mekkora a $90^\\circ$-os középponti szöghöz tartozó körszelet területe?`,
        options: ['$9\\pi\\text{ cm}^2$', '$(9\\pi - 18)\\text{ cm}^2$', '$(9\\pi - 36)\\text{ cm}^2$', '$(36\\pi - 18)\\text{ cm}^2$'],
        correct: 1,
        feedback: `A negyedkör területe $T_{\\text{cikk}} = \\frac{6^2\\pi}{4} = 9\\pi\\text{ cm}^2$, a derékszögű $OAB$ háromszög területe $\\frac{6 \\cdot 6}{2} = 18\\text{ cm}^2$, tehát $T_{\\text{szelet}} = (9\\pi - 18)\\text{ cm}^2$.`,
      },
    ],
  },

  // ── Összefoglalás ──────────────────────────────────────────
  {
    type: 'summary',
    levels: KOZEP,
    items: [
      '**Érintő és húr:** az érintő merőleges az érintési sugárra ($e \\perp OT$); külső pontból húzott két érintőszakasz egyenlő ($PT_1 = PT_2 = \\sqrt{OP^2 - r^2}$); a húr felezőmerőlegese átmegy a középponton ($m^2 + (h/2)^2 = r^2$).',
      '**Thalész-tétel:** az $AB$ átmérő fölé írt kör minden $C$ pontjára $\\angle ACB = 90^\\circ$; derékszögű háromszög köré írt körének sugara $R = c / 2$.',
      '**Középponti és kerületi szög:** ugyanazon ívhez tartozó középponti szög kétszerese a kerületi szögnek ($\\beta = 2\\alpha$); a szemközti íven $180^\\circ - \\alpha$ a kerületi szög.',
      '**Körív, körcikk, körgyűrű:** $i = 2r\\pi \\cdot \\frac{\\alpha}{360^\\circ}$, $T_{\\text{cikk}} = r^2\\pi \\cdot \\frac{\\alpha}{360^\\circ} = \\frac{r \\cdot i}{2}$, $K_{\\text{cikk}} = i + 2r$, $T_{\\text{gyűrű}} = \\pi(R^2 - r^2)$.',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Középszint + bizonyítás:** a kerületi és középponti szögek tételét 3 esetre bontva ($O$ a száron, $O$ belül, $O$ kívül) egyenlő szárú háromszöggel és külső szöggel bizonyítjuk.',
      '**Érintőszárú kerületi szög:** a húr és a végpontjában húzott érintő szöge egyenlő a szög belsejébe eső ívhez tartozó kerületi szöggel ($\\beta / 2$).',
      '**Látószögkörív:** az $AB$ szakasz $\\alpha$ szögű látószögköríve két, $AB$-re szimmetrikus nyílt körív ($A, B$ nélkül); szerkesztése az érintőszárú szög merőlegesével és az $AB$ felezőmerőlegesével történik.',
      '**Körszelet és két kör:** $T_{\\text{szelet}} = \\frac{r^2}{2}(\\alpha_{\\text{rad}} - \\sin\\alpha)$; két kör kölcsönös helyzetét a $d = O_1O_2$ centrális és az $R \\pm r$ összevetése dönti el.',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: 'Jöjjenek a **Kidolgozott feladatok**: 11 lépésenként megoldott példa, 5 tipikus érettségi hiba és 4 pontozott vizsgafeladat (2 közép + 2 emelt)!',
  },
];
