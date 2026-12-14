export default {
  id: 'S-K-34',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.3',
      thinkingSub: '3.2',
      title: 'Papírgyűjtés — hiányzó adat az átlagból',
      difficulty: 5,
      scenario: 'Luca 5 napon át vitt papírt az iskolai gyűjtésre. Az első négy nap adatait a táblázat mutatja. Azt szeretné, ha az 5 nap **átlaga pontosan 14 kg** lenne.',
      question: 'Hány kilogramm papírt kell bevinnie pénteken?',
      visual: {
        type: 'table',
        caption: 'Luca papírgyűjtése',
        headers: ['Nap', 'Hétfő', 'Kedd', 'Szerda', 'Csütörtök', 'Péntek'],
        rows: [
          ['Mennyiség', '12 kg', '15 kg', '11 kg', '14 kg', '?']
        ]
      },
      options: ['14 kg', '16 kg', '18 kg', '20 kg'],
      answer: '18 kg',
      keywords: ['átlag', 'hiányzó adat', 'táblázat'],
      solution: `Ha az 5 nap átlaga 14 kg, akkor az 5 nap alatt összesen ennyi papírt kell bevinnie:
5 · 14 = **70 kg**.

Az első négy napon eddig bevitt:
12 + 15 + 11 + 14 = **52 kg**.

Péntekre ennyi hiányzik még:
70 − 52 = **18 kg**.

*Vigyázz: ha pénteken csak 14 kg-ot vinne, az átlag kevesebb lenne 14 kg-nál, mert hétfőn és szerdán is kevesebbet vitt!*`
    },
    6: {
      contentSub: '4.3',
      thinkingSub: '3.2',
      title: 'Hiányzások — medián és módusz',
      difficulty: 6,
      scenario: 'A 15 fős csoport éves hiányzása (nap): $0, 2, 3, 5, 5, 5, 6, 7, 8, 8, 10, 10, 12, 15, 20$.',
      question: 'Mennyi a **medián** és a **módusz**?',
      options: ['medián=7, módusz=5', 'medián=8, módusz=5', 'medián=7, módusz=10', 'medián=8, módusz=10'],
      answer: 'medián=7, módusz=5',
      keywords: ['medián', 'módusz'],
      solution: `**Medián:** 15 adat → a **8. elem** a középső. Számolva sorban: 0,2,3,5,5,5,6,**7**,8,... → medián = **7**.

**Módusz:** az **5** szerepel legtöbbször (3-szor).

**A helyes válasz: medián=7, módusz=5.**`
    },
    8: {
      contentSub: '4.3',
      thinkingSub: '3.2',
      title: 'Hiányzó ugrás — átlag, medián, terjedelem',
      difficulty: 7,
      scenario: `Egy 7 fős atlétikacsoport távolugrás-eredményeit (cm-ben) feljegyezték, de egy eredmény olvashatatlan lett:
**410, 425, 440, 440, 465, 490, ?**
Tudjuk, hogy a 7 eredmény **átlaga pontosan 450 cm**.`,
      question: 'Mennyi a teljes, 7 elemű adatsor **mediánja** és **terjedelme**?',
      options: [
        'Medián: 440 cm, terjedelem: 80 cm',
        'Medián: 440 cm, terjedelem: 70 cm',
        'Medián: 450 cm, terjedelem: 80 cm',
        'Medián: 465 cm, terjedelem: 80 cm'
      ],
      answer: 'Medián: 440 cm, terjedelem: 80 cm',
      keywords: ['átlag', 'medián', 'terjedelem', 'hiányzó adat'],
      solution: `**1. A hiányzó adat meghatározása:**
- A $7$ adat összege: $7 \\cdot 450 = 3150$ cm.
- A $6$ ismert adat összege: $410 + 425 + 440 + 440 + 465 + 490 = 2670$ cm.
- A hiányzó eredmény: $3150 - 2670 = 480$ cm.

**2. Rendezés növekvő sorrendbe:**
$$410,\\; 425,\\; 440,\\; \\mathbf{440},\\; 465,\\; 480,\\; 490$$

- **Medián** ($7$ adatnál a $4.$ elem): **$440$ cm**.
- **Terjedelem:** $490 - 410 = \\mathbf{80}$ cm.

*A 70 cm-es terjedelem hibás, mert a 480 nem a legnagyobb érték; a 450 cm pedig az átlag, nem a medián.*`
    }
  }
};
