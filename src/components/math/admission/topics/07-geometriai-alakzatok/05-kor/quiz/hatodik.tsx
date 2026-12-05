import type { PracticeQuizSet } from '../../../../types';
import { CirclePartsFigure, CircleRegionsFigure, TwoCirclesRelationFigure } from '../figures';

/**
 * 7.5 A kör és részei – gyakorló kvíz a 6. osztályosoknak ('6-osztaly').
 * A kör és a körlap, középpont, sugár, átmérő, húr, körív, körzővel rajzolás, két kör helyzete.
 */
export const korQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'kor6-e-1',
      question: `Egy kör sugara $r = 7\\text{ cm}$. Mennyi ennek a körnek az átmérője?`,
      options: ['$3{,}5\\text{ cm}$', '$14\\text{ cm}$', '$21\\text{ cm}$', '$49\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Az átmérő mindig a sugár kétszerese: $d = 2 \\cdot r = 2 \\cdot 7 = \\mathbf{14\\text{ cm}}$.`,
      questionTypeBadge: 'Sugár és átmérő',
    },
    {
      id: 'kor6-e-2',
      question: `Egy kör átmérője $d = 18\\text{ cm}$. Hány centiméterre kell kinyitni a körzőt a megrajzolásához?`,
      options: ['$4{,}5\\text{ cm}$-re', '$9\\text{ cm}$-re', '$18\\text{ cm}$-re', '$36\\text{ cm}$-re'],
      correctAnswer: 1,
      explanation: `A körzőnyílás a sugár hossza, amely az átmérő fele: $r = 18 : 2 = \\mathbf{9\\text{ cm}}$.`,
      questionTypeBadge: 'Körzővel rajzolás',
    },
    {
      id: 'kor6-e-3',
      question: `Melyik szakasz a kör **leghosszabb húrja**?`,
      options: ['A sugár', 'Az átmérő', 'A körív', 'Bármelyik két pont közötti szakasz'],
      correctAnswer: 1,
      explanation: `A húr a körvonal két pontját köti össze; ezek közül a középponton áthaladó **átmérő** a leghosszabb.`,
      questionTypeBadge: 'Alapfogalom',
    },
    {
      id: 'kor6-e-4',
      question: `Az ábrán egy $O$ középpontú kör látható. Melyik szakasz a kör **sugara**?`,
      options: ['Az $AB$ szakasz', 'Az $MN$ szakasz', 'Az $OP$ szakasz', 'Az $AN$ szakasz'],
      correctAnswer: 2,
      explanation: `A sugár az $O$ középpontot köti össze a körvonal egy pontjával — az ábrán ilyen az **$OP$ szakasz** ($MN$ átmérő, $AB$ húr).`,
      questionTypeBadge: 'Kör részei ábráról',
      figure: (
        <CirclePartsFigure
          variant="basic"
          hideLabel="r"
          maxWidth={360}
          ariaLabel="Kör az O középponttal, OP szakasszal, MN átmérővel és AB húrral"
        />
      ),
    },
    {
      id: 'kor6-e-5',
      question: `Mi a különbség a **kör (körvonal)** és a **körlap** között?`,
      options: [
        'A körvonal csak a külső határvonal, a körlap a belső pontokat is tartalmazza',
        'A körlap csak a középpontot jelenti, a körvonal a sugarat',
        'A körvonal mindig nagyobb sugarú, mint a körlap',
        'Nincs közöttük semmilyen különbség',
      ],
      correctAnswer: 0,
      explanation: `A körvonal csak az $O$-tól pontosan $r$ távolságra lévő pontokból áll, míg a **körlap** a körvonalat és a belsejében lévő pontokat is tartalmazza.`,
      questionTypeBadge: 'Kör és körlap',
      figure: (
        <CircleRegionsFigure
          mode="line-vs-disk"
          hideDescriptions
          maxWidth={390}
          ariaLabel="A és B körös ábrák összehasonlítása"
        />
      ),
    },
    {
      id: 'kor6-e-6',
      question: `Egy $O$ középpontú, $5\\text{ cm}$ sugarú kör esetében hol helyezkedik el az a $P$ pont, amelyre $OP = 5\\text{ cm}$?`,
      options: ['A kör belsejében', 'Pontosan a körvonalon', 'A körön kívül', 'Csak a középpontban lehet'],
      correctAnswer: 1,
      explanation: `Minden olyan pont, amelynek a középponttól mért távolsága pontosan egyenlő a sugárral ($OP = r$), a **körvonalon** fekszik.`,
      questionTypeBadge: 'Pont és kör helyzete',
    },
    {
      id: 'kor6-e-7',
      question: `Egy $O$ középpontú kör sugara $r = 8\\text{ cm}$. Hol helyezkedik el az $A$ pont, ha $OA = 10\\text{ cm}$?`,
      options: ['A körvonalon', 'A kör belsejében', 'A körön kívül', 'A körlap határán'],
      correctAnswer: 2,
      explanation: `Mivel $OA = 10\\text{ cm} > 8\\text{ cm}$ ($OA > r$), az $A$ pont **a körön kívül** helyezkedik el.`,
      questionTypeBadge: 'Pont és kör helyzete',
    },
    {
      id: 'kor6-e-8',
      question: `Hogyan nevezzük a körvonal két pontját összekötő egyenes szakaszt?`,
      options: ['Körív', 'Sugár', 'Húr', 'Körlap'],
      correctAnswer: 2,
      explanation: `A körvonal két pontját összekötő egyenes szakasz neve a **húr** (a körvonal hajlított darabja pedig a körív).`,
      questionTypeBadge: 'Alapfogalom',
    },
    {
      id: 'kor6-e-9',
      question: `Egy kör átmérője $d = 11\\text{ cm}$. Mennyi a kör sugara?`,
      options: ['$5{,}5\\text{ cm}$', '$6\\text{ cm}$', '$22\\text{ cm}$', '$4{,}5\\text{ cm}$'],
      correctAnswer: 0,
      explanation: `A sugár az átmérő fele: $r = 11 : 2 = \\mathbf{5{,}5\\text{ cm}}$.`,
      questionTypeBadge: 'Sugár és átmérő',
    },
    {
      id: 'kor6-e-10',
      question: `Hány közös pontja lehet két egymást **metsző** körnek?`,
      options: ['$0$', '$1$', '$2$', '$4$'],
      correctAnswer: 2,
      explanation: `Két metsző kör két helyen keresztezi egymást, így pontosan **$2$ közös pontjuk** van.`,
      questionTypeBadge: 'Két kör helyzete',
    },
  ],
  medium: [
    {
      id: 'kor6-m-1',
      question: `Egy $O$ középpontú kör sugara $r = 6{,}5\\text{ cm}$. A felsorolt hosszúságok közül melyik **NEM** lehet ennek a körnek egy húrja?`,
      options: ['$5\\text{ cm}$', '$12\\text{ cm}$', '$13\\text{ cm}$', '$14\\text{ cm}$'],
      correctAnswer: 3,
      explanation: `A kör átmérője $d = 2 \\cdot 6{,}5 = 13\\text{ cm}$. Ennél hosszabb húr nem létezhet a körben, tehát a **$14\\text{ cm}$** lehetetlen.`,
      questionTypeBadge: 'Húr hosszának korlátja',
    },
    {
      id: 'kor6-m-2',
      question: `Az ábrán két közös középpontú (koncentrikus) kör látható. A kisebb sugara $r_1 = 5\\text{ cm}$, a nagyobbé $9\\text{ cm}$. Hány centiméter a két körvonal közötti távolság?`,
      options: ['$2\\text{ cm}$', '$4\\text{ cm}$', '$7\\text{ cm}$', '$14\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `A közös $O$ középpontból kiindulva a két körvonal közötti távolság a két sugár különbsége: $9 - 5 = \\mathbf{4\\text{ cm}}$.`,
      questionTypeBadge: 'Koncentrikus körök',
      figure: (
        <TwoCirclesRelationFigure
          mode="concentric-quiz"
          maxWidth={340}
          ariaLabel="Két koncentrikus kör 5 cm belső sugárral és 9 cm külső sugárral"
        />
      ),
    },
    {
      id: 'kor6-m-3',
      question: `Egy egyenesen két kör pontosan egy pontban találkozik kívülről az ábra szerint. Az első kör sugara $r_1 = 6\\text{ cm}$, a másodiké $r_2 = 4\\text{ cm}$. Mekkora a két középpont ($O_1$ és $O_2$) közötti távolság?`,
      options: ['$2\\text{ cm}$', '$8\\text{ cm}$', '$10\\text{ cm}$', '$20\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `A két középpont közötti szakaszon az első kör sugara és a második kör sugara sorakozik egymás után: $6 + 4 = \\mathbf{10\\text{ cm}}$.`,
      questionTypeBadge: 'Körök távolsága',
      figure: (
        <TwoCirclesRelationFigure
          mode="row-circles"
          maxWidth={380}
          ariaLabel="Egyenes mentén elhelyezett két kör 6 cm és 4 cm sugárral"
        />
      ),
    },
    {
      id: 'kor6-m-4',
      question: `Egy $O$ középpontú kör sugara $4\\text{ cm}$. A következő pontok távolságát mértük meg $O$-tól: $OA = 2\\text{ cm}$, $OB = 4\\text{ cm}$, $OC = 4{,}1\\text{ cm}$, $OD = 3{,}9\\text{ cm}$. Hány pont tartozik ezek közül a **körlaphoz**?`,
      options: ['$1$ pont', '$2$ pont', '$3$ pont', '$4$ pont'],
      correctAnswer: 2,
      explanation: `A körlaphoz az $OP \\le 4\\text{ cm}$ pontok tartoznak: $A$ ($2 \\le 4$), $B$ ($4 \\le 4$) és $D$ ($3{,}9 \\le 4$) igen, $C$ ($4{,}1 > 4$) nem. Ez összesen **$3$ pont**.`,
      questionTypeBadge: 'Körlap pontjai',
    },
    {
      id: 'kor6-m-5',
      question: `Egy körben az $AB$ húr $12\\text{ cm}$ hosszú. Mit tudunk biztosan mondani ennek a körnek a sugaráról ($r$)?`,
      options: [
        'Biztosan $r = 6\\text{ cm}$',
        'Biztosan $r \\ge 6\\text{ cm}$',
        'Biztosan $r < 6\\text{ cm}$',
        'Biztosan $r = 12\\text{ cm}$',
      ],
      correctAnswer: 1,
      explanation: `Mivel az átmérő a leghosszabb húr, az átmérő legalább $12\\text{ cm}$ ($d \\ge 12\\text{ cm}$), így a sugár legalább ennek fele: **$r \\ge 6\\text{ cm}$**.`,
      questionTypeBadge: 'Húr és sugár kapcsolata',
    },
    {
      id: 'kor6-m-6',
      question: `Két kör átmérőinek különbsége $6\\text{ cm}$. Mennyi a két kör sugarainak különbsége?`,
      options: ['$1{,}5\\text{ cm}$', '$3\\text{ cm}$', '$6\\text{ cm}$', '$12\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Mivel $r = d : 2$, a sugarak különbsége az átmérők különbségének pontosan a fele: $6 : 2 = \\mathbf{3\\text{ cm}}$.`,
      questionTypeBadge: 'Sugár és átmérő',
    },
    {
      id: 'kor6-m-7',
      question: `Mekkora lehet legfeljebb két olyan pont távolsága, amelyek egy $7\\text{ cm}$ sugarú körlapban találhatók?`,
      options: ['$3{,}5\\text{ cm}$', '$7\\text{ cm}$', '$14\\text{ cm}$', '$21\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Egy körlapon belül a két legtávolabbi pont egy átmérő két végpontja, távolságuk az átmérő: $d = 2 \\cdot 7 = \\mathbf{14\\text{ cm}}$.`,
      questionTypeBadge: 'Legnagyobb távolság körben',
    },
    {
      id: 'kor6-m-8',
      question: `Körzővel megszerkesztünk egy $O$ középpontú kört $4{,}5\\text{ cm}$-es körzőnyílással, majd ugyanakkora középponttal egy másikat $7\\text{ cm}$-es körzőnyílással. Mekkora a nagyobb kör átmérője?`,
      options: ['$9\\text{ cm}$', '$11{,}5\\text{ cm}$', '$14\\text{ cm}$', '$23\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `A második kör körzőnyílása a sugara ($r_2 = 7\\text{ cm}$), így az átmérője $d_2 = 2 \\cdot 7 = \\mathbf{14\\text{ cm}}$.`,
      questionTypeBadge: 'Körzővel rajzolás',
    },
    {
      id: 'kor6-m-9',
      question: `Három egyforma, $3\\text{ cm}$ sugarú körlapot szorosan egymás mellé teszünk egy egyenes mentén átfedés nélkül. Mekkora a teljes sor hossza az egyik szélétől a másik széléig?`,
      options: ['$9\\text{ cm}$', '$12\\text{ cm}$', '$15\\text{ cm}$', '$18\\text{ cm}$'],
      correctAnswer: 3,
      explanation: `Egy körlap átmérője $d = 2 \\cdot 3 = 6\\text{ cm}$. Három körlap egymás mellett $3 \\cdot 6 = \\mathbf{18\\text{ cm}}$ hosszú sort ad.`,
      questionTypeBadge: 'Sorba rendezett körök',
    },
    {
      id: 'kor6-m-10',
      question: `Egy $O$ középpontú körben két különböző pontot, $A$-t és $B$-t kijelölünk a körvonalon. Ha a kör átmérője $16\\text{ cm}$, melyik szakasz hossza **biztosan** $8\\text{ cm}$?`,
      options: ['Az $AB$ húr', 'Az $OA$ szakasz', 'Az $AB$ ív', 'A $B$-hez legközelebbi átmérő'],
      correctAnswer: 1,
      explanation: `Mivel $A$ a körvonalon van, az $OA$ szakasz sugár, így hossza biztosan $16 : 2 = \\mathbf{8\\text{ cm}}$. (Az $AB$ húr bármi lehet $0$ és $16\\text{ cm}$ között.)`,
      questionTypeBadge: 'Kör tulajdonságai',
    },
  ],
  hard: [
    {
      id: 'kor6-h-1',
      question: `Két kör két pontban, $P$-ben és $Q$-ban metszi egymást. Az első kör középpontja $O_1$, átmérője $16\\text{ cm}$; a második középpontja $O_2$, átmérője $10\\text{ cm}$. Mennyi az $O_1P + O_2P$ összeg?`,
      options: ['$13\\text{ cm}$', '$26\\text{ cm}$', '$11\\text{ cm}$', '$6\\text{ cm}$'],
      correctAnswer: 0,
      explanation: `A $P$ metszéspont mindkét körvonalon rajta van, így $O_1P = r_1 = 16 : 2 = 8\\text{ cm}$ és $O_2P = r_2 = 10 : 2 = 5\\text{ cm}$. Összegük: $8 + 5 = \\mathbf{13\\text{ cm}}$.`,
      questionTypeBadge: 'Metsző körök',
    },
    {
      id: 'kor6-h-2',
      question: `Egy téglalap alakú dobozba pontosan belefér egymás mellé szorosan $4$ egyforma korong (körlap), egy sorban. Ha a sor teljes hossza $36\\text{ cm}$, mekkora **egy korong sugara**?`,
      options: ['$9\\text{ cm}$', '$4{,}5\\text{ cm}$', '$6\\text{ cm}$', '$18\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `A $4$ korong átmérője együtt $36\\text{ cm}$, ezért egy korong átmérője $36 : 4 = 9\\text{ cm}$, a sugara pedig ennek fele: $9 : 2 = \\mathbf{4{,}5\\text{ cm}}$.`,
      questionTypeBadge: 'Összetett méretszámítás',
    },
    {
      id: 'kor6-h-3',
      question: `Két koncentrikus kör közötti sáv szélessége (a két körvonal távolsága) $3{,}5\\text{ cm}$. Ha a kisebbik kör átmérője $11\\text{ cm}$, mekkora a nagyobbik kör **átmérője**?`,
      options: ['$14{,}5\\text{ cm}$', '$18\\text{ cm}$', '$9\\text{ cm}$', '$22\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `A kisebbik kör sugara $r_1 = 11 : 2 = 5{,}5\\text{ cm}$. A nagyobbik kör sugara $r_2 = 5{,}5 + 3{,}5 = 9\\text{ cm}$, így az átmérője $d_2 = 2 \\cdot 9 = \\mathbf{18\\text{ cm}}$.`,
      questionTypeBadge: 'Koncentrikus körök',
    },
    {
      id: 'kor6-h-4',
      question: `Egy egyenesre felfűztük három kör középpontját ($O_1, O_2, O_3$) úgy, hogy az első kör átmérője $8\\text{ cm}$, a másodiké $12\\text{ cm}$, a harmadiké $10\\text{ cm}$, és a szomszédos körök szorosan egymás mellett vannak átfedés nélkül. Mekkora a két szélső középpont ($O_1$ és $O_3$) távolsága?`,
      options: ['$15\\text{ cm}$', '$21\\text{ cm}$', '$22\\text{ cm}$', '$30\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `A sugarak: $r_1 = 4\\text{ cm}$, $r_2 = 6\\text{ cm}$, $r_3 = 5\\text{ cm}$. Az $O_1O_3$ szakaszon van $r_1$, a teljes középső átmérő $d_2 = 12\\text{ cm}$, és $r_3$: $4 + 12 + 5 = \\mathbf{21\\text{ cm}}$.`,
      questionTypeBadge: 'Körlánc távolsága',
    },
    {
      id: 'kor6-h-5',
      question: `Egy $O$ középpontú kör sugara és átmérője együtt $27\\text{ cm}$ hosszú. Mennyi a kör **átmérője**?`,
      options: ['$9\\text{ cm}$', '$13{,}5\\text{ cm}$', '$18\\text{ cm}$', '$21\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Mivel $d = 2r$, a $r + d = r + 2r = 3r = 27\\text{ cm}$, ahonnan a sugár $r = 9\\text{ cm}$, az átmérő pedig $d = 2 \\cdot 9 = \\mathbf{18\\text{ cm}}$.`,
      questionTypeBadge: 'Sugár és átmérő egyenlete',
    },
    {
      id: 'kor6-h-6',
      question: `Egy falióra számlapja kör alakú, sugara $14\\text{ cm}$. A középponttól $6\\text{ cm}$-re felfelé helyezkedik el a „12” szám közepe, $6\\text{ cm}$-re jobbra pedig a „3” szám közepe. Melyik állítás IGAZ?`,
      options: [
        'A két szám közepe a körön kívül esik',
        'A két szám közötti egyenes szakasz az óra körének egy húrja',
        'Mindkét szám közepe a körlapon belül van, és az óra átmérője $28\\text{ cm}$',
        'A körzőt $28\\text{ cm}$-re kell nyitni az óra megrajzolásához',
      ],
      correctAnswer: 2,
      explanation: `Mivel $6\\text{ cm} < 14\\text{ cm}$, mindkét pont a körlapon belül van (nem a körvonalon, ezért nem húr a szakaszuk), az óra átmérője pedig $2 \\cdot 14 = \\mathbf{28\\text{ cm}}$.`,
      questionTypeBadge: 'Szöveges feladat',
    },
    {
      id: 'kor6-h-7',
      question: `Egy papírlapon két körvonalnak **nincs közös pontja**. Az első kör középpontja $O_1$ (sugara $5\\text{ cm}$), a másodiké $O_2$ (sugara $3\\text{ cm}$), és a két középpont távolsága $O_1O_2 = 1\\text{ cm}$. Milyen helyzetben van a két kör?`,
      options: [
        'Egymáson kívül fekszenek',
        'A kisebbik kör teljes egészében a nagyobbik belsejében fekszik',
        'Közös középpontúak',
        'Két pontban metszik egymást',
      ],
      correctAnswer: 1,
      explanation: `Mivel $O_1O_2 = 1\\text{ cm}$ és a kisebb kör sugara $3\\text{ cm}$, a kisebb kör legtávolabbi pontja is csak $1 + 3 = 4\\text{ cm}$-re van $O_1$-től, ami kisebb mint $5\\text{ cm}$ — így **teljesen a nagyobbik kör belsejében** van!`,
      questionTypeBadge: 'Körök helyzete',
    },
    {
      id: 'kor6-h-8',
      question: `Egy körben az egyik húr hossza $10\\text{ cm}$. Tudjuk, hogy ez a húr **nem** a kör leghosszabb húrja, de a kör sugara egész centiméter. Mi lehet a kör **legkisebb** lehetséges átmérője?`,
      options: ['$10\\text{ cm}$', '$11\\text{ cm}$', '$12\\text{ cm}$', '$20\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Mivel a $10\\text{ cm}$-es húr nem a leghosszabb, az átmérő szigorúan nagyobb $10\\text{ cm}$-nél ($d > 10$, vagyis $r > 5$). A legkisebb egész sugár $r = 6\\text{ cm}$, így a legkisebb átmérő $d = 2 \\cdot 6 = \\mathbf{12\\text{ cm}}$.`,
      questionTypeBadge: 'Logikai feladat',
    },
    {
      id: 'kor6-h-9',
      question: `Egy $O$ középpontú körlapban kijelöljük az $A$ és $B$ pontokat úgy, hogy $OA = 4\\text{ cm}$ és $OB = 6\\text{ cm}$. Ha a kör átmérője $15\\text{ cm}$, akkor a $B$ pont milyen messze van a körvonaltól a legrövidebb úton?`,
      options: ['$1{,}5\\text{ cm}$', '$3\\text{ cm}$', '$9\\text{ cm}$', '$11\\text{ cm}$'],
      correctAnswer: 0,
      explanation: `A kör sugara $r = 15 : 2 = 7{,}5\\text{ cm}$. A $B$ pont $6\\text{ cm}$-re van $O$-tól, így a sugár mentén még $7{,}5 - 6 = \\mathbf{1{,}5\\text{ cm}}$-re van a körvonaltól.`,
      questionTypeBadge: 'Távolság körvonalhoz',
    },
    {
      id: 'kor6-h-10',
      question: `Egy kör átmérője $4\\text{ cm}$-rel hosszabb, mint a sugara. Hány centiméterre nyissuk ki a körzőt a kör megrajzolásához?`,
      options: ['$2\\text{ cm}$-re', '$4\\text{ cm}$-re', '$8\\text{ cm}$-re', '$12\\text{ cm}$-re'],
      correctAnswer: 1,
      explanation: `Mivel $d = 2r$, az átmérő és a sugár különbsége $d - r = 2r - r = r$. Tehát maga a sugár $r = \\mathbf{4\\text{ cm}}$, ennyire kell nyitni a körzőt!`,
      questionTypeBadge: 'Sugár és átmérő',
    },
  ],
  cheatSheets: [
    {
      title: 'Kör és körlap, alapfogalmak',
      items: [
        'A **kör (körvonal)** az $O$ középponttól pontosan $r$ távolságra lévő pontok összessége ($OP = r$).',
        'A **körlap** a körvonalat és a belső pontokat is tartalmazza ($OP \\le r$).',
        'A körzőnyílás mindig a **sugár ($r$)** hosszát adja meg!',
      ],
    },
    {
      title: 'Sugár, átmérő és húr',
      items: [
        'Az átmérő kétszerese a sugárnak: $d = 2 \\cdot r$ és $r = d : 2$.',
        'A **húr** a körvonal két pontját összekötő szakasz; a **körív** a körvonal egy darabja.',
        'Egy körben a **leghosszabb húr** maga az **átmérő**.',
      ],
    },
    {
      title: 'Pontok helyzete a körhöz képest',
      items: [
        'Ha $OP < r$: a $P$ pont a kör belsejében (a körlapon) van.',
        'Ha $OP = r$: a $P$ pont pontosan a körvonalon (és a körlapon is) van.',
        'Ha $OP > r$: a $P$ pont a körön kívül helyezkedik el.',
      ],
    },
    {
      title: 'Két kör egymáshoz viszonyított helyzete',
      items: [
        '**Különálló körök:** $0$ közös pont (egymáson kívül vagy egymásban fekszenek).',
        '**Metsző körök:** $2$ közös pont ($P$ és $Q$).',
        '**Koncentrikus körök:** közös az $O$ középpontjuk; a körvonalak távolsága $r_2 - r_1$.',
      ],
    },
  ],
};
