export default {
  id: 'H-K-04',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.2.1',
      thinkingSub: '3.2',
      title: 'Gyümölcstál arányai',
      difficulty: 4,
      scenario: 'Anya minden **3 alma** mellé **2 körtét** tesz a gyümölcstálba. Összesen **12 alma** került a tálba.',
      question: 'Hány **gyümölcs** van így **összesen** a tálban?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Szabály',
            formula: '3 alma mellé 2 körte'
          },
          {
            label: 'A tálban',
            formula: '12 alma + ? körte'
          }
        ]
      },
      options: ['8 darab', '18 darab', '20 darab', '24 darab'],
      answer: '20 darab',
      keywords: ['arány', 'csoportosítás', 'összes darab'],
      solution: `Nézzük meg, hányszor került 3 alma a tálba!

12 : 3 = **4 csoport** alma van a tálban.

Minden csoporthoz 2 körte tartozik:
4 · 2 = **8 körte**.

Összesen a tálban: 12 alma + 8 körte = **20 darab** gyümölcs.

*Vigyázz: a 8 darab csak a körték száma — a kérdés az összes gyümölcsre kíváncsi!*`
    },
    6: {
      contentSub: '2.2.1',
      thinkingSub: '3.2',
      title: 'Családi torta — arányok',
      difficulty: 6,
      scenario: 'Egy családi zsúrra egy tortát **4 : 3 : 2** arányban vág fel három gyerek között (Dani, Eszti, Fanni). Eszti **9 szeletet** kapott.',
      question: 'Hány szelet volt az **egész torta**?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Dani : Eszti : Fanni',
            formula: '4 : 3 : 2',
            result: ''
          },
          {
            label: 'Eszti',
            formula: '3 rész',
            result: '= 9 szelet'
          }
        ]
      },
      options: ['18', '24', '27', '30'],
      answer: '27',
      keywords: ['arány', 'arányos osztás', 'komplex'],
      solution: `**Arányos osztás:**

Eszti 3 rész $= 9$ szelet, tehát 1 rész $= 3$ szelet.

- Dani: $4 \\cdot 3 = 12$
- Eszti: $3 \\cdot 3 = 9$
- Fanni: $2 \\cdot 3 = 6$

**Összesen: $12 + 9 + 6 = \\mathbf{27}$ szelet.**`
    },
    8: {
      contentSub: '2.2.1',
      thinkingSub: '3.2',
      title: 'Festékkeverés dobozokkal',
      difficulty: 6,
      scenario: 'Egy különleges türkiz falfestéket fehér, kék és zöld alapfestékből **5 : 3 : 2** tömegarányban kevernek ki. A festőnek otthon van **4,5 kg** kék festéke, és az egészet fel akarja használni. Fehér és zöld festékből csak **2 kg-os**, nem megbontható dobozokat árulnak a boltban (otthon ezekből nincs).',
      question: 'Legalább hány doboz fehér és zöld festéket kell összesen vásárolnia?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Keverési arány',
            formula: 'fehér : kék : zöld = 5 : 3 : 2'
          },
          {
            label: 'Adott mennyiség',
            formula: 'kék = 4,5 kg   |   1 doboz = 2 kg'
          }
        ]
      },
      options: ['5 doboz', '6 doboz', '7 doboz', '8 doboz'],
      answer: '6 doboz',
      keywords: ['arány', 'felfelé kerekítés', 'valós feltétel'],
      solution: `**1. Egy arányrész tömege:**
A kék festék 3 rész, ami $4{,}5\\text{ kg}$, tehát 1 rész:
$$4{,}5 : 3 = 1{,}5\\text{ kg}.$$

**2. A szükséges fehér és zöld festék tömege:**
- Fehér ($5$ rész): $5 \\cdot 1{,}5 = 7{,}5\\text{ kg}$,
- Zöld ($2$ rész): $2 \\cdot 1{,}5 = 3{,}0\\text{ kg}$.

**3. Dobozok száma színenként (felfelé kerekítve):**
- Fehérből: $7{,}5 : 2 = 3{,}75 \\to \\mathbf{4}$ doboz,
- Zöldből: $3{,}0 : 2 = 1{,}5 \\to \\mathbf{2}$ doboz.

Összesen $4 + 2 = \\mathbf{6}$ dobozt kell vennie.

*Az 5 doboz akkor jön ki, ha a fehér dobozszámot lefelé kerekítjük ($3 + 2$), pedig két különböző színű festékből külön-külön kell megvenni a megkezdett dobozokat.*`
    }
  }
};
