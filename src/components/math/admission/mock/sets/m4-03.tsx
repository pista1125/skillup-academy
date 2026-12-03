import type { MockExam } from '../types';
import { CuboidSolid } from '../figures';

/** 4. osztályosok – 3. próbafelvételi (8 évfolyamos gimnázium). Szerkezet: BLUEPRINT.md, M4 (1–10). */

const INK = '#334155';

/** Pad négy hellyel a fényképhez. */
function Bench() {
  return (
    <svg viewBox="0 0 420 150" className="w-full h-auto" role="img" aria-label="pad négy ülőhellyel" style={{ maxWidth: 420 }}>
      <rect x="30" y="70" width="360" height="18" rx="4" fill="#d6a774" stroke="#7c4a1e" strokeWidth="2" />
      <rect x="30" y="30" width="360" height="14" rx="4" fill="#d6a774" stroke="#7c4a1e" strokeWidth="2" />
      <line x1="50" y1="88" x2="50" y2="125" stroke="#7c4a1e" strokeWidth="5" />
      <line x1="370" y1="88" x2="370" y2="125" stroke="#7c4a1e" strokeWidth="5" />
      <line x1="60" y1="44" x2="60" y2="70" stroke="#7c4a1e" strokeWidth="4" />
      <line x1="360" y1="44" x2="360" y2="70" stroke="#7c4a1e" strokeWidth="4" />
      {[1, 2, 3, 4].map((i) => (
        <g key={i}>
          <circle cx={30 + 45 * (2 * i - 1)} cy="60" r="14" fill="#ede9fe" stroke="#7c3aed" strokeWidth="2" />
          <text x={30 + 45 * (2 * i - 1)} y="65" fontSize="14" textAnchor="middle" fontWeight="bold" fill={INK}>
            {i}.
          </text>
        </g>
      ))}
      <text x="30" y="145" fontSize="12" fill={INK}>
        ← bal szél
      </text>
      <text x="390" y="145" fontSize="12" textAnchor="end" fill={INK}>
        jobb szél →
      </text>
    </svg>
  );
}

/** A Sárkányexpressz menetrendje (táblázat). */
function Timetable() {
  const rows: [string, string][] = [
    ['Mesekert', 'indul 8:15'],
    ['Erdőszél', 'érkezik 8:42'],
    ['Tópart', 'érkezik 9:05'],
    ['Hegyalja', 'érkezik 9:37'],
    ['Felhőváros', 'érkezik 10:10'],
  ];
  return (
    <svg viewBox="0 0 360 220" className="w-full h-auto" role="img" aria-label="menetrend" style={{ maxWidth: 360 }}>
      <rect x="10" y="10" width="340" height="34" fill="#7c3aed" rx="4" />
      <text x="25" y="33" fontSize="14" fill="#fff" fontWeight="bold">
        Állomás
      </text>
      <text x="200" y="33" fontSize="14" fill="#fff" fontWeight="bold">
        Időpont
      </text>
      {rows.map(([a, b], i) => (
        <g key={a}>
          <rect x="10" y={44 + i * 34} width="340" height="34" fill={i % 2 ? '#f5f3ff' : '#ffffff'} stroke="#ddd6fe" />
          <text x="25" y={66 + i * 34} fontSize="14" fill={INK}>
            {a}
          </text>
          <text x="200" y={66 + i * 34} fontSize="14" fill={INK}>
            {b}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** Négy ház négy színben (a gazdák nevét nem írjuk rá). */
function Houses() {
  const cols: [string, string][] = [
    ['#f87171', 'piros'],
    ['#fde047', 'sárga'],
    ['#4ade80', 'zöld'],
    ['#60a5fa', 'kék'],
  ];
  return (
    <svg viewBox="0 0 420 130" className="w-full h-auto" role="img" aria-label="négy színes ház" style={{ maxWidth: 420 }}>
      {cols.map(([c, n], i) => {
        const x = 20 + i * 100;
        return (
          <g key={n}>
            <rect x={x} y="50" width="70" height="50" fill={c} stroke={INK} strokeWidth="2" />
            <polygon points={`${x - 6},50 ${x + 35},15 ${x + 76},50`} fill="#a16207" stroke={INK} strokeWidth="2" />
            <rect x={x + 26} y="70" width="18" height="30" fill="#fff" stroke={INK} strokeWidth="1.5" />
            <text x={x + 35} y="120" fontSize="13" textAnchor="middle" fill={INK} fontWeight="bold">
              {n}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** Varázsbab-sor: minden levélen az előző két levél számának összege áll (az utolsó még üres). */
function BeanChain() {
  const vals = ['2', '3', '5', '8', '?'];
  const x = (i: number) => 50 + i * 90;
  return (
    <svg viewBox="0 0 460 150" className="w-full h-auto" role="img" aria-label="számok sora: mindegyik az előző kettő összege" style={{ maxWidth: 460 }}>
      <defs>
        <marker id="m403arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#16a34a" />
        </marker>
      </defs>
      <path d="M 20 110 C 120 90 220 120 300 100 S 420 90 450 100" fill="none" stroke="#15803d" strokeWidth="4" />
      {/* a szabály: a 2. és 3. levélből lesz a 4. */}
      <path d={`M ${x(1)} 60 Q ${x(2)} 10 ${x(3) - 8} 50`} fill="none" stroke="#16a34a" strokeWidth="2" strokeDasharray="5 4" markerEnd="url(#m403arrow)" />
      <path d={`M ${x(2)} 60 Q ${x(2) + 45} 30 ${x(3) - 4} 56`} fill="none" stroke="#16a34a" strokeWidth="2" strokeDasharray="5 4" markerEnd="url(#m403arrow)" />
      {vals.map((v, i) => (
        <g key={i}>
          <ellipse cx={x(i)} cy={85} rx="30" ry="22" fill={v === '?' ? '#f0fdf4' : '#bbf7d0'} stroke="#15803d" strokeWidth="2" />
          <text x={x(i)} y={92} fontSize="20" textAnchor="middle" fontWeight="bold" fill={INK}>
            {v}
          </text>
          <text x={x(i)} y={135} fontSize="11" textAnchor="middle" fill="#64748b">
            {i + 1}. levél
          </text>
        </g>
      ))}
    </svg>
  );
}

/** Varázsgép: bedobott szám → kijövő szám. */
function MagicMachine() {
  const pairs: [number, number][] = [
    [3, 10],
    [5, 16],
    [8, 25],
    [10, 31],
  ];
  return (
    <svg viewBox="0 0 440 170" className="w-full h-auto" role="img" aria-label="varázsgép táblázattal">
      <rect x="20" y="40" width="110" height="80" rx="10" fill="#ede9fe" stroke="#7c3aed" strokeWidth="2.5" />
      <text x="75" y="78" fontSize="14" textAnchor="middle" fill="#5b21b6" fontWeight="bold">
        VARÁZS-
      </text>
      <text x="75" y="96" fontSize="14" textAnchor="middle" fill="#5b21b6" fontWeight="bold">
        GÉP
      </text>
      <text x="75" y="25" fontSize="12" textAnchor="middle" fill={INK}>
        be ↓
      </text>
      <text x="75" y="142" fontSize="12" textAnchor="middle" fill={INK}>
        ki ↓
      </text>
      <rect x="160" y="40" width="270" height="80" fill="#fff" stroke="#ddd6fe" />
      <line x1="160" y1="80" x2="430" y2="80" stroke="#ddd6fe" />
      <text x="170" y="66" fontSize="13" fill={INK} fontWeight="bold">
        Be
      </text>
      <text x="170" y="106" fontSize="13" fill={INK} fontWeight="bold">
        Ki
      </text>
      {pairs.map(([a, b], i) => (
        <g key={a}>
          <line x1={210 + i * 55} y1="40" x2={210 + i * 55} y2="120" stroke="#ddd6fe" />
          <text x={237 + i * 55} y="66" fontSize="15" textAnchor="middle" fill={INK}>
            {a}
          </text>
          <text x={237 + i * 55} y="106" fontSize="15" textAnchor="middle" fill={INK}>
            {b}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** Kiskocka-építmény: hátsó sor 3–2–1, első sor 2–1–1 kocka magas. */
const CUBES = [
  ...[3, 2, 1].flatMap((h, x) => Array.from({ length: h }, (_, z) => ({ x, y: 1, z, dx: 1, dy: 1, dz: 1 }))),
  ...[2, 1, 1].flatMap((h, x) => Array.from({ length: h }, (_, z) => ({ x, y: 0, z, dx: 1, dy: 1, dz: 1 }))),
];

export const m4_03: MockExam = {
  id: 'm4-03',
  examType: '8-osztaly',
  index: 3,
  tasks: [
    {
      badge: 'Helyi érték',
      topic: 3,
      intro:
        'Dömdödöm, a manó kincsesládájában **3 ezres**, **15 százas**, **4 tízes** és **27 egyes** pénzérme van. (Az ezres 1000 tallért, a százas 100 tallért, a tízes 10 tallért, az egyes 1 tallért ér.)',
      items: [
        { id: 'a', prompt: 'Hány tallér van összesen a ládában?', points: 1, suffix: 'tallér', answer: { kind: 'number', value: 4567 }, explain: '$3000+1500+40+27=4567$' },
        {
          id: 'b',
          prompt: 'Dömdödöm az egész kincsét **csak százas** érmékre szeretné beváltani. Legfeljebb hány százast kaphat érte?',
          points: 1,
          suffix: 'százast',
          answer: { kind: 'number', value: 45 },
          explain: '4567-ben 45 egész százas van (4500 tallér), a maradék 67 tallérból már nem jön ki egy százas.',
        },
        {
          id: 'c',
          prompt:
            'Sorold fel az összes olyan **kerek százast** (100-zal osztható számot), amely **nagyobb** Dömdödöm kincsénél, de **kisebb 4900-nál**! (Hibás számért pontlevonás jár.)',
          points: 3,
          answer: { kind: 'set', values: [4600, 4700, 4800] },
          explain: '4567 után a következő kerek százas a 4600, aztán 4700 és 4800; a 4900 már nem kisebb 4900-nál.',
        },
      ],
    },
    {
      badge: 'Műveleti sorrend',
      topic: 3,
      intro: 'Végezd el a műveleteket! Figyelj a műveletek sorrendjére!',
      items: [
        { id: 'a', prompt: '$36 + 4 \\cdot 5 = \\ldots$', points: 1, answer: { kind: 'number', value: 56 }, explain: 'Előbb szorzunk: $4\\cdot5=20$, aztán $36+20=56$.' },
        { id: 'b', prompt: '$(36 + 4) \\cdot 5 = \\ldots$', points: 1, answer: { kind: 'number', value: 200 }, explain: 'Előbb a zárójel: $40\\cdot5=200$.' },
        { id: 'c', prompt: '$100 - 64 : 8 = \\ldots$', points: 1, answer: { kind: 'number', value: 92 }, explain: 'Előbb osztunk: $64:8=8$, aztán $100-8=92$.' },
        { id: 'd', prompt: '$7 \\cdot 8 - 3 \\cdot 9 = \\ldots$', points: 1, answer: { kind: 'number', value: 29 }, explain: '$56-27=29$' },
        {
          id: 'e',
          prompt: 'Melyik számot kell a pontok helyére írni, hogy igaz legyen? $(\\ldots - 15) : 5 = 9$',
          points: 1,
          answer: { kind: 'number', value: 60 },
          explain: 'Visszafelé: $9\\cdot5=45$, majd $45+15=60$.',
        },
      ],
    },
    {
      badge: 'Idő, mértékegységek',
      topic: 10,
      intro: 'A Sárkánycirkusz előadása **15 óra 40 perckor** kezdődik, és **1 óra 35 percig** tart.',
      items: [
        { id: 'a', prompt: 'Hány percig tart az előadás?', points: 1, suffix: 'perc', answer: { kind: 'number', value: 95 }, explain: '$60+35=95$ perc.' },
        {
          id: 'b',
          prompt: 'Mikor ér véget az előadás? Írd be a perceket!',
          points: 1,
          prefix: '17 óra',
          suffix: 'perc',
          answer: { kind: 'number', value: 15 },
          explain: '15 óra 40 perc + 20 perc = 16 óra; + 1 óra = 17 óra; + 15 perc = 17 óra 15 perc.',
        },
        {
          id: 'c',
          prompt: 'Bóbita, a bohóc 4 labdával zsonglőrködik, mindegyik 75 dkg. Hány kg a 4 labda együtt?',
          points: 1,
          suffix: 'kg',
          answer: { kind: 'number', value: 3 },
          explain: '$4\\cdot75=300$ dkg $=3$ kg.',
        },
        { id: 'd', prompt: 'A kötéltáncos rúdja 2 m 5 cm hosszú. Levágnak belőle 80 cm-t. Hány cm marad?', points: 1, suffix: 'cm', answer: { kind: 'number', value: 125 }, explain: '$205-80=125$' },
        {
          id: 'e',
          prompt: 'Melyik a **leghosszabb** idő?',
          points: 1,
          answer: { kind: 'choice', options: ['(A) 100 perc', '(B) másfél óra', '(C) 3 negyedóra', '(D) 1 óra 45 perc'], correct: 3 },
          explain: 'Percben: 100; 90; 45; 105. A leghosszabb az 1 óra 45 perc.',
        },
      ],
    },
    {
      badge: 'Ülésrend',
      topic: 1,
      intro:
        'Dani (**D**), Emma (**E**), Feri (**F**) és Gabi (**G**) fényképhez ülnek le egy padra. Egy ülésrendet a gyerekek betűivel írj le, **balról jobbra** haladva (például: **DEFG**).',
      figure: <Bench />,
      items: [
        {
          id: 'a',
          prompt: 'Először csak Dani, Emma és Feri ül le egy háromszemélyes padra. Hányféle sorrendben ülhetnek le?',
          points: 1,
          suffix: 'féle',
          answer: { kind: 'number', value: 6 },
          explain: 'DEF, DFE, EDF, EFD, FDE, FED – 6 sorrend.',
        },
        {
          id: 'b',
          prompt:
            'Most mind a négyen leülnek a négyszemélyes padra. **Gabi a bal szélen ül**, **Emma és Feri egymás mellett** ül. Sorold fel az összes lehetséges ülésrendet, vesszővel elválasztva! (Hibás ülésrendért pontlevonás jár.)',
          points: 4,
          answer: { kind: 'set', values: ['GDEF', 'GDFE', 'GEFD', 'GFED'] },
          explain: 'A 2–4. helyen Emma és Feri vagy a 2–3., vagy a 3–4. helyen ül, kétféle sorrendben: GEFD, GFED, GDEF, GDFE.',
        },
      ],
    },
    {
      badge: 'Menetrend',
      topic: 11,
      intro: 'A Sárkányexpressz Mesekertből Felhővárosba közlekedik. A táblázat a reggeli vonat menetrendjét mutatja. (Az állomásokon a vonat csak egy pillanatra áll meg.)',
      figure: <Timetable />,
      items: [
        { id: 'a', prompt: 'Hány perc alatt ér a vonat Mesekertből Erdőszélre?', points: 1, suffix: 'perc', answer: { kind: 'number', value: 27 }, explain: '8:15-től 8:42-ig 27 perc.' },
        { id: 'b', prompt: 'Hány percig tart a teljes út Mesekerttől Felhővárosig?', points: 1, suffix: 'perc', answer: { kind: 'number', value: 115 }, explain: '8:15-től 10:15-ig 2 óra = 120 perc, ennél 5 perccel kevesebb: 115 perc.' },
        {
          id: 'c',
          prompt: 'Melyik két szomszédos állomás között tart **a legtovább** az út?',
          points: 1,
          answer: { kind: 'choice', options: ['(A) Mesekert – Erdőszél', '(B) Erdőszél – Tópart', '(C) Tópart – Hegyalja', '(D) Hegyalja – Felhőváros'], correct: 3 },
          explain: 'A szakaszok: 27, 23, 32 és 33 perc; a leghosszabb Hegyalja – Felhőváros.',
        },
        {
          id: 'd',
          prompt: 'A jegy ára minden megtett szakaszért (két szomszédos állomás között) **150 tallér**. Hány tallérba kerül a jegy Erdőszéltől Felhővárosig?',
          points: 1,
          suffix: 'tallér',
          answer: { kind: 'number', value: 450 },
          explain: 'Erdőszél – Tópart – Hegyalja – Felhőváros: 3 szakasz, $3\\cdot150=450$.',
        },
        {
          id: 'e',
          prompt: 'A vonat **óránként** indul, mindig ugyanilyen menetrend szerint. Csilla 9 óra 20 perckor ér ki a Tópart állomásra. Hány percet kell várnia a következő vonatra?',
          points: 1,
          suffix: 'perc',
          answer: { kind: 'number', value: 45 },
          explain: 'A Tópartra a vonatok 9:05-kor, 10:05-kor… érkeznek. 9:20-tól 10:05-ig 45 perc.',
        },
      ],
    },
    {
      badge: 'Ki-kicsoda?',
      topic: 1,
      intro:
        'Kati, Lali, Misi és Nóri négy különböző színű házban lakik (piros, sárga, zöld, kék). Mindegyiküknek egy háziállata van: kutya, macska, papagáj vagy hörcsög – mindenkinek másik.\n\n- Lali háza sárga.\n- Kati háza nem piros és nem kék.\n- A papagáj a zöld házban lakik.\n- A kutya nem a sárga házban lakik.\n- Nóri hörcsögöt tart.\n- Misi háza nem kék.',
      figure: <Houses />,
      items: [
        {
          id: 'a',
          prompt: 'Ki lakik a kék házban?',
          points: 1,
          answer: { kind: 'choice', options: ['(A) Kati', '(B) Lali', '(C) Misi', '(D) Nóri'], correct: 3 },
          explain: 'Lali sárga, Kati így csak zöld lehet, Misi nem kék, tehát piros; a kék házban Nóri lakik.',
        },
        {
          id: 'b',
          prompt: 'Kinek van papagája?',
          points: 1,
          answer: { kind: 'choice', options: ['(A) Kati', '(B) Lali', '(C) Misi', '(D) Nóri'], correct: 0 },
          explain: 'A papagáj a zöld házban lakik, az pedig Katié.',
        },
        {
          id: 'c',
          prompt: 'Kinek van kutyája?',
          points: 1,
          answer: { kind: 'choice', options: ['(A) Kati', '(B) Lali', '(C) Misi', '(D) Nóri'], correct: 2 },
          explain: 'Kati papagájos, Nóri hörcsögös; a kutya nem a sárga házban (Lalinál) van, tehát Misié.',
        },
        {
          id: 'd',
          prompt: 'Milyen színű a macska gazdájának háza?',
          points: 1,
          answer: { kind: 'choice', options: ['(A) piros', '(B) sárga', '(C) zöld', '(D) kék'], correct: 1 },
          explain: 'A macska Lalié maradt, az ő háza sárga.',
        },
        {
          id: 'e',
          prompt: 'Melyik állat lakik a piros házban?',
          points: 1,
          answer: { kind: 'choice', options: ['(A) kutya', '(B) macska', '(C) papagáj', '(D) hörcsög'], correct: 0 },
          explain: 'A piros ház Misié, neki kutyája van.',
        },
      ],
    },
    {
      badge: 'Számsorozat',
      topic: 1,
      intro:
        'Jancsi varázsbabja minden nap egy új levelet hajt, és minden levélre egy szám van írva. A 3. levéltől kezdve **minden levélen az előző két levél számának összege áll**. Az ábrán Jancsi babszárának első leveleit látod.',
      figure: <BeanChain />,
      items: [
        { id: 'a', prompt: 'Melyik szám áll az **5.** levélen?', points: 1, answer: { kind: 'number', value: 13 }, explain: '$5+8=13$' },
        {
          id: 'b',
          prompt: 'Hányadik az a levél, amelyen először áll **100-nál nagyobb** szám?',
          points: 1,
          suffix: '. levél',
          answer: { kind: 'number', value: 10 },
          explain: 'A számok: 2, 3, 5, 8, 13, 21, 34, 55, 89, **144** – ez a 10. levél.',
        },
        {
          id: 'c',
          prompt: 'Juliska babszárán is ez a szabály érvényes. Az ő 3., 4. és 5. levelén ez áll: **9, 14, 23**. Melyik szám áll Juliska **2.** levelén?',
          points: 1,
          answer: { kind: 'number', value: 5 },
          explain: 'A 4. levél = 2. levél + 3. levél, tehát a 2. levél $14-9=5$.',
        },
        {
          id: 'd',
          prompt: 'Melyik szám áll Juliska **1.** levelén?',
          points: 1,
          answer: { kind: 'number', value: 4 },
          explain: 'A 3. levél = 1. levél + 2. levél, így az 1. levél $9-5=4$. (Ellenőrzés: 4, 5, 9, 14, 23.)',
        },
        {
          id: 'e',
          prompt: 'Panni babszárán is ez a szabály érvényes. Az 1. levelén **3** áll, a 3. levelén **10**. Melyik szám áll az **5.** levelén?',
          points: 1,
          answer: { kind: 'number', value: 27 },
          explain: 'A 2. levél: $10-3=7$. Innen tovább: 4. levél $7+10=17$, 5. levél $10+17=27$. (A sor: 3, 7, 10, 17, 27.)',
        },
      ],
    },
    {
      badge: 'Kiskocka-építmény',
      topic: 10,
      intro:
        'Micimackó egyforma kiskockákból lépcsős építményt ragasztott az asztalra. Az építményben **nincs üreg**: minden kiskocka az asztalon vagy egy másik kiskockán áll (a takarásban lévő részeken is).',
      figure: <CuboidSolid boxes={CUBES} unit={46} width={340} />,
      items: [
        { id: 'a', prompt: 'Hány kiskockából áll az építmény?', points: 1, suffix: 'kiskocka', answer: { kind: 'number', value: 10 }, explain: 'Oszloponként: hátul $3+2+1$, elöl $2+1+1$, összesen 10.' },
        { id: 'b', prompt: 'Hány kiskocka van a legfelső (harmadik) szinten?', points: 1, suffix: 'kiskocka', answer: { kind: 'number', value: 1 }, explain: 'Csak a bal hátsó oszlop 3 kocka magas.' },
        {
          id: 'c',
          prompt: 'Egy kiskocka éle **2 cm**. Hány cm magas az építmény?',
          points: 1,
          suffix: 'cm',
          answer: { kind: 'number', value: 6 },
          explain: 'A legmagasabb oszlop 3 kocka: $3\\cdot2=6$ cm.',
        },
        {
          id: 'd',
          prompt: 'Malacka ugyanennyi, ugyanilyen (2 cm élű) kiskockából egyetlen egyenes tornyot épít: mindegyiket az előző tetejére teszi. Hány cm magas lesz a torony?',
          points: 1,
          suffix: 'cm',
          answer: { kind: 'number', value: 20 },
          explain: '10 kiskocka egymáson: $10\\cdot2=20$ cm.',
        },
        {
          id: 'e',
          prompt: 'Micimackó mézzel bekente az építmény összes olyan kiskocka-lapját, amely **felülről** vagy **elölről** nézve látszik. Hány kiskocka-lapot kent be mézzel?',
          points: 1,
          suffix: 'lapot',
          answer: { kind: 'number', value: 12 },
          explain: 'Felülről minden oszlop tetejét látjuk: 6 lap. Elölről oszloponként a magasabbat: $3+2+1=6$ lap. Összesen $6+6=12$.',
        },
      ],
    },
    {
      badge: 'Életkor',
      topic: 4,
      intro:
        'Bori, Csaba és Dóra testvérek. Életkoruk összege ma **21 év**. Bori **4 évvel idősebb** Csabánál, Dóra pedig **fele annyi idős**, mint Bori.',
      items: [
        {
          id: 'a',
          prompt: 'Hány éves most a három testvér? **Írd le a gondolatmenetedet!** (Próbálgatással is dolgozhatsz, de ellenőrizd a megoldást!)',
          points: 3,
          answer: {
            kind: 'self',
            solution:
              'Bori életkorának párosnak kell lennie, hiszen Dóra fele annyi idős. Próbálgatás Csaba életkorával:\n\n- Csaba 4 → Bori 8, Dóra 4, összeg 16 (kevés)\n- Csaba 6 → Bori 10, Dóra 5, összeg **21** ✓\n- Csaba 8 → Bori 12, Dóra 6, összeg 26 (sok)\n\nTehát **Bori 10, Csaba 6, Dóra 5 éves**. Ellenőrzés: $10-6=4$, $10:2=5$, $10+6+5=21$.',
            rubric: [
              { text: 'Rendszeres próbálgatás vagy helyes gondolatmenet (pl. Csaba életkorának változtatásával, Bori páros)', points: 1 },
              { text: 'Helyes életkorok: Bori 10, Csaba 6, Dóra 5 éves', points: 1 },
              { text: 'Ellenőrzés mindhárom feltétellel (különbség 4, fele, összeg 21)', points: 1 },
            ],
          },
        },
        {
          id: 'b',
          prompt: 'Hány év múlva lesz a három testvér életkorának összege **36 év**?',
          points: 1,
          suffix: 'év múlva',
          answer: { kind: 'number', value: 5 },
          explain: 'Évente mindhárman 1 évet öregszenek, az összeg évente 3-mal nő: $(36-21):3=5$.',
        },
        {
          id: 'c',
          prompt: 'Hány évvel ezelőtt volt Bori pontosan **kétszer** annyi idős, mint Csaba?',
          points: 1,
          suffix: 'évvel',
          answer: { kind: 'number', value: 2 },
          explain: 'A különbségük mindig 4 év; Bori akkor kétszer annyi idős, ha Csaba 4, Bori 8 éves. Ez $6-4=2$ évvel ezelőtt volt.',
        },
      ],
    },
    {
      badge: 'Szabálykeresés',
      topic: 1,
      intro: 'Varázsló Vilmos varázsgépe minden bedobott számból egy új számot készít, **mindig ugyanazzal a szabállyal**. A táblázat néhány bedobott (Be) és kijött (Ki) számot mutat.',
      figure: <MagicMachine />,
      items: [
        {
          id: 'a',
          prompt: 'Melyik a gép szabálya?',
          points: 1,
          answer: { kind: 'choice', options: ['(A) hozzáad 7-et', '(B) megszorozza 3-mal, majd hozzáad 1-et', '(C) megszorozza 2-vel, majd hozzáad 4-et', '(D) megszorozza 4-gyel, majd elvesz 2-t'], correct: 1 },
          explain: 'Mind a négy szabály jó a 3-ra (10), de az 5-re csak a (B): $5\\cdot3+1=16$; és $8\\cdot3+1=25$, $10\\cdot3+1=31$.',
        },
        { id: 'b', prompt: 'Mi jön ki, ha a 7-et dobjuk be?', points: 1, answer: { kind: 'number', value: 22 }, explain: '$7\\cdot3+1=22$' },
        { id: 'c', prompt: 'Mi jön ki, ha a 20-at dobjuk be?', points: 1, answer: { kind: 'number', value: 61 }, explain: '$20\\cdot3+1=61$' },
        { id: 'd', prompt: 'Melyik számot dobták be, ha **100** jött ki?', points: 1, answer: { kind: 'number', value: 33 }, explain: 'Visszafelé: $100-1=99$, $99:3=33$.' },
        {
          id: 'e',
          prompt: 'Vilmos bedob egy számot, majd a kijött számot **újra bedobja**. Másodszorra **76** jön ki. Melyik számot dobta be először?',
          points: 1,
          answer: { kind: 'number', value: 8 },
          explain: 'Visszafelé kétszer: $(76-1):3=25$, majd $(25-1):3=8$. (Ellenőrzés: $8\\to25\\to76$.)',
        },
      ],
    },
  ],
};
