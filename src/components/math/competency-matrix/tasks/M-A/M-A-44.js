export default {
  id: 'M-A-44',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.1.3',
      thinkingSub: '2.2',
      title: 'Számkártyákból a legnagyobb páros',
      difficulty: 4,
      scenario: 'Gergő négy számkártyát húzott: **3**, **7**, **2** és **5**. Mindegyik kártyát pontosan egyszer felhasználva egy négyjegyű **páros** számot akar kirakni.',
      question: 'Melyik a **legnagyobb** ilyen négyjegyű páros szám?',
      visual: {
        type: 'sequence',
        elements: ['3', '7', '2', '5']
      },
      options: ['7532', '7523', '7352', '5732'],
      answer: '7532',
      keywords: ['helyi érték', 'páros szám', 'számképzés'],
      solution: `Ahhoz, hogy a szám **páros** legyen, az egyesek helyére páros számjegynek kell kerülnie:

- a négy kártya közül csak a **2** páros, tehát az kerül a végére
- a maradék három kártyából (7, 5, 3) csökkenő sorrendben kapjuk a legnagyobb számot: **7, 5, 3**

Így a keresett szám: **7532**.

*Vigyázz: a 7523 páratlan, mert 3-ra végződik!*`
    },
    6: {
      contentSub: '1.4.2',
      thinkingSub: '2.3',
      title: 'Prímtényezős felbontás',
      difficulty: 5,
      scenario: 'A **72** szám prímtényezős felbontására vagy kíváncsi.',
      question: 'Melyik a **helyes felbontás**?',
      visual: {
        type: 'formula',
        formula: '72 = ?',
        variables: []
      },
      options: ['2³ · 3²', '2² · 3³', '2³ · 3³', '2² · 3²'],
      answer: '2³ · 3²',
      keywords: ['prímtényező', 'oszthatóság'],
      solution: '$72 = 8 \\cdot 9 = 2^3 \\cdot 3^2$.'
    },
    8: {
      contentSub: '1.4.2',
      thinkingSub: '2.2',
      title: 'Elmosódott azonosító — oszthatóság 12-vel',
      difficulty: 7,
      scenario: 'Egy raktári dobozon az ötjegyű azonosítószám egyik számjegye elmosódott: **47 5?2**. A leltárlistából tudjuk, hogy a szám osztható **12-vel**.',
      question: 'Mennyi a kérdőjel helyére írható ÖSSZES megfelelő számjegy összege?',
      visual: {
        type: 'sequence',
        elements: ['4', '7', '5', '?', '2']
      },
      options: ['9', '12', '15', '18'],
      answer: '12',
      keywords: ['oszthatósági szabály', '12-vel való oszthatóság', 'maradék'],
      solution: `Egy szám pontosan akkor osztható **12-vel**, ha **4-gyel és 3-mal** is osztható (mivel 3 és 4 relatív prímek).

1. **4-gyel való oszthatóság:** az utolsó két számjegyből álló $?2$ szám osztható 4-gyel, tehát:
   $$? \\in \\{1;\\ 3;\\ 5;\\ 7;\\ 9\\}$$

2. **3-mal való oszthatóság:** a számjegyek összege $4 + 7 + 5 + ? + 2 = 18 + ?$ osztható 3-mal, tehát:
   $$? \\in \\{0;\\ 3;\\ 6;\\ 9\\}$$

**Mindkét feltételnek megfelelő számjegyek:** $3$ és $9$.
Összegük: $3 + 9 = \\mathbf{12}$.

*A 18 akkor jön ki, ha a 3-mal való oszthatóság összes megoldását ($0 + 3 + 6 + 9$) összeadjuk, megfeledkezve a 4-gyel való oszthatóságról.*`
    }
  }
};
