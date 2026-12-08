import type { PracticeQuizSet } from '../../../../types';
import {
  EmeltAmortRow,
  EmeltBalanceCurve,
  EmeltComboTimeline,
  EmeltPrepayDiagram,
  EmeltThmCompare,
} from './emelt-figures';

/**
 * 7.4 Megtakarítás, hitel, törlesztés – emelt szintű gyakorló kvíz.
 * easy: törlesztési terv sorai, tőketörlesztések mértani sorozata, induló tőke + gyűjtőjáradék, max hitel, THM fogalma;
 * medium: fennálló tartozás H_k, előtörlesztés új törlesztője, THM-jellegű ajánlat-összehasonlítás, hitel futamideje;
 * hard: összetett előtörlesztés (futamidő-rövidítés, díjjal), halasztott megtakarítás, kamatadó + infláció, paraméteres/inverz feladatok.
 */
export const hitelMegtakaritasQuizEmelt: PracticeQuizSet = {
  easy: [
    {
      id: 'hit-e-e-1',
      question: `$1\\,000\\,000$ Ft induló tőke mellé 3 éven át minden év elején még $100\\,000$ Ft-ot fizetünk be évi 10%-os kamatos kamatra. Mennyi pénz lesz a számlán a 3. év végén?`,
      options: ['$1\\,662\\,000$ Ft', '$1\\,695\\,100$ Ft', '$1\\,730\\,300$ Ft', '$1\\,597\\,200$ Ft'],
      correctAnswer: 1,
      explanation: `$1\\,000\\,000 \\cdot 1{,}1^3 + 100\\,000 \\cdot 1{,}1 \\cdot \\dfrac{1{,}1^3 - 1}{0{,}1} = 1\\,331\\,000 + 364\\,100 = 1\\,695\\,100$ Ft.`,
      questionTypeBadge: 'Induló tőke + gyűjtőjáradék',
      figure: <EmeltComboTimeline initial="1M Ft" regular="100e" rate="10%" target="? Ft (3 év)" />,
    },
    {
      id: 'hit-e-e-2',
      question: `Egy $2\\,000\\,000$ Ft-os, évi 10%-os annuitásos hitel éves törlesztőrészlete $600\\,000$ Ft. Mennyi a **2. év kamatrésze** az ábrán látható törlesztési terv szerint?`,
      options: ['$200\\,000$ Ft', '$160\\,000$ Ft', '$140\\,000$ Ft', '$180\\,000$ Ft'],
      correctAnswer: 1,
      explanation: `Az 1. évben a kamat $200\\,000$ Ft, a tőketörlesztés $600\\,000 - 200\\,000 = 400\\,000$ Ft, így a 2. év nyitó tartozása $1\\,600\\,000$ Ft. Ennek 10%-a $160\\,000$ Ft.`,
      questionTypeBadge: 'Törlesztési terv',
      figure: (
        <EmeltAmortRow
          row1={['1.', '2 000 000', '200 000', '400 000', '1 600 000']}
          row2={['2.', '1 600 000', '? Ft', '…', '…']}
        />
      ),
    },
    {
      id: 'hit-e-e-3',
      question: `Egy évi 8%-os annuitásos hitel 1. évében a tőketörlesztés $200\\,000$ Ft. Mennyi a tőketörlesztés a **3. évben**?`,
      options: ['$200\\,000$ Ft', '$232\\,000$ Ft', '$233\\,280$ Ft', '$216\\,000$ Ft'],
      correctAnswer: 2,
      explanation: `Annuitásos hitelnél a tőketörlesztések $q = 1{,}08$ hányadosú mértani sorozatot alkotnak: $A_3 = A_1 \\cdot 1{,}08^2 = 200\\,000 \\cdot 1{,}1664 = 233\\,280$ Ft.`,
      questionTypeBadge: 'Tőketörlesztések sorozata',
    },
    {
      id: 'hit-e-e-4',
      question: `Melyik képlet adja meg egy $H$ összegű, $q$ kamattényezőjű, $T$ törlesztőrészletű hitel **fennálló tartozását** pontosan a $k$-adik törlesztés után?`,
      options: [
        '$H_k = H - k \\cdot T$',
        '$H_k = H \\cdot q^k - k \\cdot T$',
        '$H_k = H \\cdot q^k - T \\cdot \\dfrac{q^k - 1}{q - 1}$',
        '$H_k = H \\cdot q^k - T \\cdot q \\cdot \\dfrac{q^k - 1}{q - 1}$',
      ],
      correctAnswer: 2,
      explanation: `A $k$-adik időszak végére a hitel $H \\cdot q^k$-ra nő, ebből levonódik a $k$ darab, időszak végi $T$ törlesztőrészlet felkamatozott értéke: $T \\cdot \\dfrac{q^k - 1}{q - 1}$.`,
      questionTypeBadge: 'Fennálló tartozás képlete',
    },
    {
      id: 'hit-e-e-5',
      question: `Egy $1\\,000\\,000$ Ft-os, évi 10%-os, 3 éves annuitásos hitel éves törlesztője kb. $402\\,115$ Ft. Mennyi a záró tartozás az **1. év végén**?`,
      options: ['$597\\,885$ Ft', '$697\\,885$ Ft', '$666\\,667$ Ft', '$700\\,000$ Ft'],
      correctAnswer: 1,
      explanation: `$H_1 = 1\\,000\\,000 \\cdot 1{,}1 - 402\\,115 = 1\\,100\\,000 - 402\\,115 = 697\\,885$ Ft.`,
      questionTypeBadge: 'Záró tartozás',
    },
    {
      id: 'hit-e-e-6',
      question: `Legfeljebb mekkora hitelt vehetünk fel 24 hónapra, havi 1%-os kamatra (évi 12%), ha havonta legfeljebb $100\\,000$ Ft-ot tudunk törleszteni?`,
      options: ['$2\\,400\\,000$ Ft', '$2\\,124\\,339$ Ft', '$1\\,890\\,120$ Ft', '$2\\,250\\,000$ Ft'],
      correctAnswer: 1,
      explanation: `$H = T \\cdot \\dfrac{1 - q^{-n}}{q - 1} = 100\\,000 \\cdot \\dfrac{1 - 1{,}01^{-24}}{0{,}01} \\approx 2\\,124\\,339$ Ft.`,
      questionTypeBadge: 'Maximális hitelösszeg',
    },
    {
      id: 'hit-e-e-7',
      question: `Egy annuitásos hitel 1. évében a tőketörlesztés $300\\,000$ Ft, a 2. évben $330\\,000$ Ft. Mennyi a hitel éves kamatlába?`,
      options: ['$8\\%$', '$9\\%$', '$10\\%$', '$11\\%$'],
      correctAnswer: 2,
      explanation: `Mivel $A_2 = A_1 \\cdot q$, a kamattényező $q = \\dfrac{330\\,000}{300\\,000} = 1{,}10$, tehát az éves kamatláb $10\\%$.`,
      questionTypeBadge: 'Kamatláb tőketörlesztésből',
    },
    {
      id: 'hit-e-e-8',
      question: `Melyik költségelem **NEM** része a Teljes Hiteldíj Mutató (THM) számításának?`,
      options: [
        'A névleges kamat',
        'A kötelező folyósítási és hitelbírálati díj',
        'A késedelmi kamat és az előtörlesztési díj',
        'A hitelhez kötelezően előírt bankszámla havi vezetési díja',
      ],
      correctAnswer: 2,
      explanation: `A THM a szerződésszerű teljesítéshez kapcsolódó kötelező költségeket tartalmazza; a késedelmi kamat és az esetleges előtörlesztési díj nem része.`,
      questionTypeBadge: 'THM fogalma',
    },
    {
      id: 'hit-e-e-9',
      question: `Egy $4\\,000\\,000$ Ft-os hitelnél a bank a 2%-os folyósítási díjat közvetlenül levonja a kiutalt összegből. Mennyit kap kézhez az ügyfél?`,
      options: ['$4\\,080\\,000$ Ft', '$3\\,920\\,000$ Ft', '$3\\,980\\,000$ Ft', '$3\\,200\\,000$ Ft'],
      correctAnswer: 1,
      explanation: `A 2% díj $4\\,000\\,000 \\cdot 0{,}02 = 80\\,000$ Ft, így kézhez $4\\,000\\,000 - 80\\,000 = 3\\,920\\,000$ Ft érkezik (miközben a $4\\,000\\,000$ Ft-ra fizeti a kamatot!).`,
      questionTypeBadge: 'Folyósítási díj',
    },
    {
      id: 'hit-e-e-10',
      question: `Miért van az annuitásos hitel futamidejének pontosan a **felénél** még a felvett tőke **több mint 50%-a** hátra?`,
      options: [
        'Mert a futamidő első felében a törlesztőrészletek nagyobb hányada kamatra megy el, kevesebb tőkét törlesztünk.',
        'Mert a bank csak a futamidő második felében kezd tőkét levonni.',
        'Mert a kamatláb a futamidő felétől csökken.',
        'Csak 10%-nál magasabb kamatnál igaz, alacsonyabbnál pontosan 50% marad.',
      ],
      correctAnswer: 0,
      explanation: `Bármely pozitív kamatlábnál a futamidő első felében magasabb a kamatrész, így lassabban fogy a tőke, ezért a fennálló tartozás görbéje felfelé domború (több mint 50% marad félidőben).`,
      questionTypeBadge: 'Tartozás dinamikája',
    },
  ],
  medium: [
    {
      id: 'hit-e-m-1',
      question: `Egy $5\\,000\\,000$ Ft-os, évi 8%-os, 5 éves annuitásos hitel éves törlesztője kb. $1\\,252\\,282$ Ft. Mekkora a fennálló tőketartozás a **2. év végén**?`,
      options: ['$3\\,000\\,000$ Ft', '$3\\,227\\,253$ Ft', '$2\\,495\\,436$ Ft', '$3\\,450\\,112$ Ft'],
      correctAnswer: 1,
      explanation: `$H_2 = 5\\,000\\,000 \\cdot 1{,}08^2 - 1\\,252\\,282{,}27 \\cdot \\dfrac{1{,}08^2 - 1}{0{,}08} = 5\\,832\\,000 - 2\\,604\\,747 \\approx 3\\,227\\,253$ Ft.`,
      questionTypeBadge: 'Fennálló tartozás',
    },
    {
      id: 'hit-e-m-2',
      question: `Az előző feladatban a 2. év végén fennálló $3\\,227\\,253$ Ft-ból $500\\,000$ Ft-ot díjmentesen előtörlesztünk. Mennyi lesz az új éves törlesztőrészlet a maradék 3 évre (évi 8% kamat mellett)?`,
      options: ['$1\\,058\\,266$ Ft', '$909\\,084$ Ft', '$1\\,120\\,450$ Ft', '$1\\,002\\,115$ Ft'],
      correctAnswer: 0,
      explanation: `Maradék tőke: $2\\,727\\,253$ Ft. A 3 éves új törlesztő: $T' = 2\\,727\\,253 \\cdot 1{,}08^3 \\cdot \\dfrac{0{,}08}{1{,}08^3 - 1} \\approx 1\\,058\\,266$ Ft.`,
      questionTypeBadge: 'Előtörlesztés',
      figure: <EmeltPrepayDiagram remaining="3 227 253 Ft" prepay="500 000 Ft" leftTerm="3 év (8%)" questionLabel="T' = ? Ft/év" />,
    },
    {
      id: 'hit-e-m-3',
      question: `Egy $4\\,000\\,000$ Ft-os, 3 éves (36 hónapos) hitelre két ajánlat van: „A” bank 6% kamat (havi $0{,}5\\%$) + $120\\,000$ Ft egyszeri díj; „B” bank $7{,}2\\%$ kamat (havi $0{,}6\\%$), 0 Ft díj. Melyik olcsóbb összesen, és kb. mennyivel?`,
      options: [
        'Az „A” bank olcsóbb kb. $41\\,277$ Ft-tal.',
        'A „B” bank olcsóbb kb. $41\\,277$ Ft-tal.',
        'A „B” bank olcsóbb kb. $120\\,000$ Ft-tal.',
        'Az „A” bank olcsóbb kb. $78\\,723$ Ft-tal.',
      ],
      correctAnswer: 1,
      explanation: `„A” bank: $36 \\cdot T_A + 120\\,000 \\approx 4\\,380\\,759 + 120\\,000 = 4\\,500\\,759$ Ft. „B” bank: $36 \\cdot T_B \\approx 4\\,459\\,482$ Ft. A „B” bank kb. $41\\,277$ Ft-tal olcsóbb.`,
      questionTypeBadge: 'THM összehasonlítás',
      figure: (
        <EmeltThmCompare
          title="4 000 000 Ft · 36 hónap"
          offerA={{ rate: 'évi 6% (0,5%/hó)', fee: '120 000 Ft egyszeri' }}
          offerB={{ rate: 'évi 7,2% (0,6%/hó)', fee: '0 Ft' }}
        />
      ),
    },
    {
      id: 'hit-e-m-4',
      question: `Egy $10\\,000\\,000$ Ft-os, évi 12%-os (havi $1\\%$) hitelt havi $150\\,000$ Ft-tal törlesztünk. Legalább hány hónap alatt fizetjük vissza?`,
      options: ['67 hónap', '110 hónap', '111 hónap', '120 hónap'],
      correctAnswer: 2,
      explanation: `$q^n = \\dfrac{T}{T - H(q - 1)} = \\dfrac{150\\,000}{150\\,000 - 100\\,000} = 3 \\Rightarrow n = \\dfrac{\\lg 3}{\\lg 1{,}01} \\approx 110{,}41$. Felfelé kerekítve: 111 hónap.`,
      questionTypeBadge: 'Hitel futamideje',
    },
    {
      id: 'hit-e-m-5',
      question: `$2\\,000\\,000$ Ft induló tőke mellé minden év elején $200\\,000$ Ft-ot fizetünk be évi 5%-os kamatra. Legalább hány év végén haladja meg az egyenleg a $6\\,000\\,000$ Ft-ot?`,
      options: ['10 év', '11 év', '12 év', '9 év'],
      correctAnswer: 1,
      explanation: `$S_n = (2\\,000\\,000 + 4\\,200\\,000) \\cdot 1{,}05^n - 4\\,200\\,000 > 6\\,000\\,000 \\Rightarrow 1{,}05^n > \\dfrac{10\\,200}{6\\,200} \\approx 1{,}6452 \\Rightarrow n > 10{,}20$, tehát legalább 11 év ($S_{10} \\approx 5{,}899\\,147$ Ft, $S_{11} \\approx 6\\,404\\,104$ Ft).`,
      questionTypeBadge: 'Kombinált futamidő',
    },
    {
      id: 'hit-e-m-6',
      question: `Egy $6\\,000\\,000$ Ft-os, évi 6%-os (havi $0{,}5\\%$), 10 éves (120 hónapos) annuitásos hitel havi törlesztője kb. $66\\,612$ Ft. Mennyi a fennálló tőketartozás a futamidő felénél (60 hónap után)?`,
      options: ['$3\\,000\\,000$ Ft', '$3\\,445\\,559$ Ft', '$2\\,554\\,441$ Ft', '$3\\,996\\,720$ Ft'],
      correctAnswer: 1,
      explanation: `$H_{60} = 6\\,000\\,000 \\cdot 1{,}005^{60} - 66\\,612{,}30 \\cdot \\dfrac{1{,}005^{60} - 1}{0{,}005} \\approx 3\\,445\\,559$ Ft (a tőke kb. 57,4%-a még hátravan!).`,
      questionTypeBadge: 'Félidei tartozás',
      figure: <EmeltBalanceCurve loan="6M Ft" midLabel="60. hó" endLabel="120. hó" />,
    },
    {
      id: 'hit-e-m-7',
      question: `Egy $3\\,000\\,000$ Ft-os, évi 10%-os, 4 éves annuitásos hitelnél mennyi a **4. (utolsó) év tőketörlesztése** (forintra kerekítve)?`,
      options: ['$750\\,000$ Ft', '$646\\,412$ Ft', '$860\\,375$ Ft', '$946\\,412$ Ft'],
      correctAnswer: 2,
      explanation: `$T = 3\\,000\\,000 \\cdot 1{,}1^4 \\cdot \\dfrac{0{,}1}{1{,}1^4 - 1} \\approx 946\\,412$ Ft. Az 1. év kamata $300\\,000$ Ft, így $A_1 = 646\\,412$ Ft, és $A_4 = A_1 \\cdot 1{,}1^3 \\approx 860\\,375$ Ft (ami egyben $T / 1{,}1$!).`,
      questionTypeBadge: 'Utolsó tőketörlesztés',
    },
    {
      id: 'hit-e-m-8',
      question: `Egy lekötött betét bruttó kamata évi 8%, amelyből 15% kamatadót vonnak le. Az éves infláció 5%. Mennyi a pontos nettó **reálhozam**?`,
      options: ['$1{,}80\\%$', '$1{,}71\\%$', '$3{,}00\\%$', '$2{,}86\\%$'],
      correctAnswer: 1,
      explanation: `A nettó kamat $8\\% \\cdot (1 - 0{,}15) = 6{,}8\\%$. A pontos reálhozam: $\\dfrac{1{,}068}{1{,}05} - 1 \\approx 0{,}01714$, azaz kb. $1{,}71\\%$.`,
      questionTypeBadge: 'Nettó reálhozam',
    },
    {
      id: 'hit-e-m-9',
      question: `Egy család 5 évre (60 hónap), évi 9%-os kamatra (havi $0{,}75\\%$) legfeljebb havi $80\\,000$ Ft-ot tud vállalni. Mekkora a maximálisan felvehető hitelösszeg?`,
      options: ['$4\\,800\\,000$ Ft', '$3\\,853\\,870$ Ft', '$4\\,120\\,500$ Ft', '$3\\,410\\,220$ Ft'],
      correctAnswer: 1,
      explanation: `$H = 80\\,000 \\cdot \\dfrac{1 - 1{,}0075^{-60}}{0{,}0075} \\approx 3\\,853\\,870$ Ft.`,
      questionTypeBadge: 'Felvehető hitelösszeg',
    },
    {
      id: 'hit-e-m-10',
      question: `Egy $2\\,000\\,000$ Ft-os, évi 10%-os, 4 éves hitelnél ($T \\approx 630\\,942$ Ft) a 2. év végén $1\\,095\\,023$ Ft a tartozás. $300\\,000$ Ft előtörlesztésekor 2% ($6000$ Ft) díjat számítanak fel, az új törlesztő a maradék 2 évre $458\\,084$ Ft. Mennyi a **nettó** (díjjal csökkentett) kamatmegtakarítás?`,
      options: ['$45\\,714$ Ft', '$39\\,714$ Ft', '$345\\,714$ Ft', '$51\\,714$ Ft'],
      correctAnswer: 1,
      explanation: `Bruttó megtakarítás: $2 \\cdot (630\\,942 - 458\\,084) - 300\\,000 \\approx 45\\,714$ Ft. A $6000$ Ft előtörlesztési díjat levonva a tiszta haszon kb. $39\\,714$ Ft.`,
      questionTypeBadge: 'Előtörlesztési díj',
    },
  ],
  hard: [
    {
      id: 'hit-e-h-1',
      question: `Egy $12\\,000\\,000$ Ft-os, évi 6%-os (havi $0{,}5\\%$), 15 éves (180 hónapos) hitel havi törlesztője kb. $101\\,263$ Ft. Mennyi a fennálló tartozás 5 év (60 hónap) után?`,
      options: ['$8\\,000\\,000$ Ft', '$9\\,121\\,092$ Ft', '$5\\,924\\,220$ Ft', '$8\\,640\\,500$ Ft'],
      correctAnswer: 1,
      explanation: `$H_{60} = 12\\,000\\,000 \\cdot 1{,}005^{60} - 101\\,262{,}82 \\cdot \\dfrac{1{,}005^{60} - 1}{0{,}005} \\approx 9\\,121\\,092$ Ft (5 év alatt a futamidő harmada eltelt, mégis a tőke kevesebb mint negyede fogyott el!).`,
      questionTypeBadge: 'Hosszú távú tartozás',
    },
    {
      id: 'hit-e-h-2',
      question: `$1\\,000\\,000$ Ft induló tőke mellé 6 éven át minden év elején ugyanakkora $x$ összeget fizetünk be évi 5%-os kamatra, hogy a 6. év végére pontosan $3\\,000\\,000$ Ft-unk legyen. Mennyi $x$?`,
      options: ['$232\\,414$ Ft', '$244\\,035$ Ft', '$277\\,778$ Ft', '$205\\,110$ Ft'],
      correctAnswer: 0,
      explanation: `Az induló tőke 6 év alatt $1\\,000\\,000 \\cdot 1{,}05^6 \\approx 1\\,340\\,096$ Ft-ra nő. A hiányzó $1\\,659\\,904$ Ft-ot a gyűjtőjáradék adja: $x = \\dfrac{1\\,659\\,904 \\cdot 0{,}05}{1{,}05 \\cdot (1{,}05^6 - 1)} \\approx 232\\,414$ Ft.`,
      questionTypeBadge: 'Célösszeg induló tőkével',
    },
    {
      id: 'hit-e-h-3',
      question: `Egy bank a 2%-os folyósítási díjat eleve levonja a felvett hitelösszegből. Mekkora névleges hitelt kell felvennünk ahhoz, hogy pontosan $4\\,000\\,000$ Ft-ot kapjunk kézhez?`,
      options: ['$4\\,080\\,000$ Ft', '$4\\,081\\,633$ Ft', '$4\\,020\\,000$ Ft', '$4\\,100\\,000$ Ft'],
      correctAnswer: 1,
      explanation: `Ha $H$ a felvett hitel, akkor $0{,}98 \\cdot H = 4\\,000\\,000 \\Rightarrow H = \\dfrac{4\\,000\\,000}{0{,}98} \\approx 4\\,081\\,633$ Ft. (A $4\\,080\\,000$ Ft hibás, mert annak 98%-a csak $3\\,998\\,400$ Ft!)`,
      questionTypeBadge: 'Nettó folyósítás',
    },
    {
      id: 'hit-e-h-4',
      question: `Egy $2\\,000\\,000$ Ft-os, évi 8%-os, 5 éves annuitásos hitel éves törlesztője $T$. Melyik képlet adja meg a 3. év végi fennálló tartozást ($H_3$) a **hátralévő 2 törlesztőrészlet jelenértékeként**?`,
      options: [
        '$T \\cdot \\dfrac{1 - 1{,}08^{-2}}{0{,}08}$',
        '$T \\cdot \\dfrac{1{,}08^2 - 1}{0{,}08}$',
        '$2 \\cdot T$',
        '$T \\cdot \\dfrac{1 - 1{,}08^{-3}}{0{,}08}$',
      ],
      correctAnswer: 0,
      explanation: `A fennálló tartozás minden pillanatban egyenlő a még hátralévő $n - k = 2$ törlesztőrészlet jelenértékével: $H_3 = T \\cdot \\dfrac{1 - 1{,}08^{-2}}{0{,}08} \\approx 893\\,260$ Ft.`,
      questionTypeBadge: 'Jelenérték-szemlélet',
    },
    {
      id: 'hit-e-h-5',
      question: `5 éven át minden év elején $100\\,000$ Ft-ot fizetünk be évi 6%-os kamatra, majd a 6–8. évben már nem fizetünk be semmit, csak hagyjuk kamatozni a pénzt további 3 évig. Mennyi lesz az egyenleg a 8. év végén?`,
      options: ['$597\\,532$ Ft', '$711\\,670$ Ft', '$671\\,387$ Ft', '$754\\,370$ Ft'],
      correctAnswer: 1,
      explanation: `Az 5. év végén $S_5 = 100\\,000 \\cdot 1{,}06 \\cdot \\dfrac{1{,}06^5 - 1}{0{,}06} \\approx 597\\,532$ Ft. Ez még 3 évig kamatozik tovább: $597\\,532 \\cdot 1{,}06^3 \\approx 711\\,670$ Ft.`,
      questionTypeBadge: 'Halasztott megtakarítás',
    },
    {
      id: 'hit-e-h-6',
      question: `Egy $6\\,000\\,000$ Ft-os, évi 6%-os (havi $0{,}5\\%$), 60 hónapos hitel havi törlesztője $115\\,997$ Ft, a 30. hónap végén a tartozás $3\\,224\\,022$ Ft. Ekkor $1\\,000\\,000$ Ft-ot előtörlesztünk, de a **havi törlesztőt változatlanul hagyjuk**. Hány hónappal rövidül meg a futamidő?`,
      options: ['6 hónappal', '9 hónappal', '10 hónappal', '12 hónappal'],
      correctAnswer: 1,
      explanation: `Új tőke: $2\\,224\\,022$ Ft. A hátralévő hónapok száma: $n' = \\dfrac{\\lg(115\\,997 / (115\\,997 - 2\\,224\\,022 \\cdot 0{,}005))}{\\lg 1{,}005} \\approx 20{,}21$, tehát 21 hónap kell a 30 helyett → **9 hónappal** rövidül a futamidő.`,
      questionTypeBadge: 'Futamidő-rövidítés',
    },
    {
      id: 'hit-e-h-7',
      question: `Egy $5\\,000\\,000$ Ft-os, évi 8%-os, 5 éves annuitásos hitel éves törlesztője $1\\,252\\,282$ Ft. Mennyi a **3. év tőketörlesztése** (forintra kerekítve)?`,
      options: ['$852\\,282$ Ft', '$920\\,465$ Ft', '$994\\,102$ Ft', '$1\\,000\\,000$ Ft'],
      correctAnswer: 2,
      explanation: `Az 1. év kamata $5\\,000\\,000 \\cdot 0{,}08 = 400\\,000$ Ft, így $A_1 = 1\\,252\\,282 - 400\\,000 = 852\\,282$ Ft. Mivel $A_k$ mértani sorozat ($q = 1{,}08$), $A_3 = 852\\,282 \\cdot 1{,}08^2 \\approx 994\\,102$ Ft.`,
      questionTypeBadge: 'Mértani tőketörlesztés',
    },
    {
      id: 'hit-e-h-8',
      question: `4 éven át minden év elején $200\\,000$ Ft-ot teszünk be évi 8%-os kamatra ($S_4 \\approx 973\\,320$ Ft). Mekkora éves kamatos kamat mellett adna ugyanennyit 4 év alatt az elején egyszerre betett $800\\,000$ Ft?`,
      options: ['$4{,}00\\%$', '$5{,}02\\%$', '$6{,}15\\%$', '$8{,}00\\%$'],
      correctAnswer: 1,
      explanation: `$800\\,000 \\cdot x^4 = 973\\,320 \\Rightarrow x = \\sqrt[4]{\\dfrac{973\\,320}{800\\,000}} \\approx 1{,}0502$, tehát kb. évi $5{,}02\\%$-os kamat elegendő (hiszen a teljes összeg végig 4 évig kamatozik).`,
      questionTypeBadge: 'Egyenértékű kamatláb',
    },
    {
      id: 'hit-e-h-9',
      question: `Egy $3\\,000\\,000$ Ft-os, 5 éves (60 hónapos) hitelre az „A” bank évi 6%-os kamatot (havi $0{,}5\\%$) és havi $5000$ Ft kezelési költséget kér; a „B” bank évi $7{,}8\\%$-os kamatot (havi $0{,}65\\%$) díjak nélkül. Melyik az olcsóbb összesen, és kb. mennyivel?`,
      options: [
        'Az „A” bank kb. $147\\,358$ Ft-tal.',
        'A „B” bank kb. $147\\,358$ Ft-tal.',
        'A „B” bank kb. $300\\,000$ Ft-tal.',
        'Az „A” bank kb. $52\\,642$ Ft-tal.',
      ],
      correctAnswer: 1,
      explanation: `„A” bank: $60 \\cdot T_A + 60 \\cdot 5000 \\approx 3\\,479\\,904 + 300\\,000 = 3\\,779\\,904$ Ft. „B” bank: $60 \\cdot T_B \\approx 3\\,632\\,546$ Ft. A „B” bank kb. $147\\,358$ Ft-tal kedvezőbb.`,
      questionTypeBadge: 'Havi díj és THM',
    },
    {
      id: 'hit-e-h-10',
      question: `Egy $10\\,000\\,000$ Ft-os, évi 9%-os (havi $0{,}75\\%$), 10 éves (120 hónapos) hitel havi törlesztője kb. $126\\,676$ Ft. Mennyivel csökken a tőketartozás az **1. teljes év (12 hónap)** alatt?`,
      options: ['$1\\,520\\,112$ Ft-tal', '$646\\,339$ Ft-tal', '$1\\,000\\,000$ Ft-tal', '$873\\,773$ Ft-tal'],
      correctAnswer: 1,
      explanation: `$H_{12} = 10\\,000\\,000 \\cdot 1{,}0075^{12} - 126\\,675{,}77 \\cdot \\dfrac{1{,}0075^{12} - 1}{0{,}0075} \\approx 9\\,353\\,661$ Ft. A tőkecsökkenés $10\\,000\\,000 - 9\\,353\\,661 = 646\\,339$ Ft (a befizetett $1{,}52$ millió Ft több mint fele kamat volt!).`,
      questionTypeBadge: 'Első évi tőkefogyás',
    },
  ],
  cheatSheets: [
    {
      title: 'Annuitás levezetése és átrendezése',
      items: [
        'Fennálló tartozás k időszak után: Hₖ = H · qᵏ − T · (qᵏ − 1)/(q − 1) = T · (1 − q⁻⁽ⁿ⁻ᵏ⁾)/(q − 1).',
        'Maximális hitelösszeg adott T keretből: H = T · (1 − q⁻ⁿ)/(q − 1).',
        'Futamidő keresése: qⁿ = T / (T − H·(q − 1)), csak akkor van megoldás, ha T > H·(q − 1).',
        'Tőketörlesztések sorozata: Aₖ₊₁ = Aₖ · q (mértani sorozat!), az utolsó évben Aₙ = T / q.',
      ],
    },
    {
      title: 'Törlesztési terv és előtörlesztés',
      items: [
        'A k-adik időszakban: kamat Kₖ = Hₖ₋₁ · r, tőke Aₖ = T − Kₖ, záró tartozás Hₖ = Hₖ₋₁ − Aₖ.',
        'Előtörlesztés E összeggel: új fennálló tőke Hₖ′ = Hₖ − E; innen új T′ vagy rövidebb n′ számolható.',
        'Nettó kamatmegtakarítás: eredeti hátralévő kifizetés − (E + új hátralévő kifizetés + előtörlesztési díj).',
        'A futamidő felénél a fennálló tőke mindig több mint H/2 (felfelé domború csökkenés).',
      ],
    },
    {
      title: 'THM és összetett megtakarítás',
      items: [
        'Teljes hitelköltség összehasonlítása: n · T + egyszeri díjak + n · havi díjak (azonos kézhez kapott összegre!).',
        'Ha d% díjat levonnak a folyósításból, a kézhez kapott összeg (1 − d/100) · H.',
        'Induló tőke + év eleji gyűjtőjáradék: Sₙ = T₀ · qⁿ + x · q · (qⁿ − 1)/(q − 1).',
        'Futamidő keresésekor emeld ki qⁿ-t: Sₙ = (T₀ + x·q/(q − 1)) · qⁿ − x·q/(q − 1).',
      ],
    },
  ],
};
