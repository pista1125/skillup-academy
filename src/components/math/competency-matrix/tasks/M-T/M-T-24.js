export default {
  id: 'M-T-24',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.2.1',
      thinkingSub: '1.4',
      title: 'Vásárlás a papírboltban',
      difficulty: 2,
      scenario: 'Léna füzetet, tollat és radírt vett a papírboltban. Nézd meg a blokkot!',
      question: 'Mennyit fizetett Léna **összesen**?',
      visual: {
        type: 'table',
        caption: 'Papírbolti blokk',
        headers: ['Áru', 'Ár'],
        rows: [
          ['Vonalas füzet', '450 Ft'],
          ['Kék toll', '280 Ft'],
          ['Radír', '190 Ft']
        ]
      },
      options: ['820 Ft', '910 Ft', '920 Ft', '940 Ft'],
      answer: '920 Ft',
      keywords: ['összeadás', 'blokk', 'vásárlás'],
      solution: `Adjuk össze a három tételt:

- 450 + 280 = **730 Ft**
- 730 + 190 = **920 Ft**

Léna összesen **920 Ft**-ot fizetett.`
    },
    6: {
      contentSub: '1.2.1',
      thinkingSub: '1.4',
      title: 'Blokk összegzése',
      difficulty: 2,
      scenario: 'Nézd meg az alábbi vásárlási blokkot.',
      question: 'Mennyi az **összesen fizetendő**?',
      visual: {
        type: 'table',
        caption: 'Blokk',
        headers: ['Termék', 'db', 'Egységár', 'Összesen'],
        rows: [
          ['Tej', '2', '410 Ft', '820 Ft'],
          ['Kenyér', '1', '580 Ft', '580 Ft'],
          ['Sajt', '1', '1290 Ft', '1290 Ft'],
          ['Banán', '1', '490 Ft', '490 Ft']
        ]
      },
      options: ['3080 Ft', '3180 Ft', '3280 Ft', '4180 Ft'],
      answer: '3180 Ft',
      keywords: ['műveletsor', 'összeadás'],
      solution: `- Tej: $2 \\cdot 410 = 820$ Ft
- Kenyér: $1 \\cdot 580 = 580$ Ft
- Sajt: $1 \\cdot 1290 = 1290$ Ft
- Banán: $1 \\cdot 490 = 490$ Ft

**Összesen: 3180 Ft.**`
    },
    8: {
      contentSub: '1.4.2',
      thinkingSub: '1.3',
      title: 'Tehetségkutató műsorszámai',
      difficulty: 4,
      scenario: 'Az iskolai tehetségkutatón **11 csoport** lép fel. Minden csoport legalább **1**, de legfeljebb **2** műsorszámmal jelentkezhetett. A műsorban összesen **17 produkciót** láthatott a közönség.',
      question: 'Hány csoport készült két műsorszámmal?',
      options: ['6', '5', '7', '11'],
      answer: '6',
      keywords: ['maradék', 'logikus számlálás', 'kivonás'],
      solution: `Mivel mind a $11$ csoport előad legalább $1$ műsorszámot, ez már $11$ produkció.

A fennmaradó produkciók száma:
$17 - 11 = \\mathbf{6}$.

Mivel egy csoport legfeljebb még $1$ további műsorszámot adhatott elő, pontosan **6 csoport** készült két műsorszámmal (és $11 - 6 = 5$ csoport eggyel).`
    }
  }
};
