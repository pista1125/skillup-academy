export default {
  id: 'S-A-02',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.3',
      thinkingSub: '2.3',
      title: 'Távolugrás az udvaron',
      difficulty: 3,
      scenario: 'Hat negyedikes tanuló távolugrásban mérte össze az erejét. Az eredményeiket centiméterben a táblázat mutatja.',
      question: 'Mennyivel ugrott nagyobbat a **legtávolabbra** ugró gyerek a **legkisebbet** ugrónál?',
      visual: {
        type: 'table',
        caption: 'Távolugrás eredmények',
        headers: ['Tanuló', 'Bence', 'Dóra', 'Máté', 'Lili', 'Ákos', 'Sára'],
        rows: [
          ['Ugrás (cm)', '115', '128', '142', '119', '136', '124']
        ]
      },
      options: ['19 cm-rel', '23 cm-rel', '27 cm-rel', '31 cm-rel'],
      answer: '27 cm-rel',
      keywords: ['terjedelem', 'táblázat', 'legnagyobb', 'legkisebb'],
      solution: `Keressük meg a legnagyobb és a legkisebb ugrást a táblázatban:

- legnagyobb eredmény: **142 cm** (Máté)
- legkisebb eredmény: **115 cm** (Bence)

A különbség: 142 − 115 = **27 cm**.

*Vigyázz: ne az első és az utolsó oszlopot vond ki egymásból, mindig keresd meg a tényleges legnagyobbat és legkisebbet!*`
    },
    6: {
      contentSub: '4.3',
      thinkingSub: '2.3',
      title: 'Medián és terjedelem',
      difficulty: 5,
      scenario: 'Hét barát megmérte a magasságát (cm-ben). Az értékek növekvő sorrendben láthatók a táblázatban.',
      question: 'Mennyi a **medián** és a **terjedelem**?',
      visual: {
        type: 'table',
        caption: 'Magasságok (cm), növekvő sorrend',
        headers: ['Sorszám', '1.', '2.', '3.', '4.', '5.', '6.', '7.'],
        rows: [
          ['Magasság', '142', '146', '148', '150', '153', '156', '162']
        ]
      },
      options: [
        'medián = 148, terjedelem = 14',
        'medián = 150, terjedelem = 20',
        'medián = 150, terjedelem = 14',
        'medián = 153, terjedelem = 20'
      ],
      answer: 'medián = 150, terjedelem = 20',
      keywords: ['medián', 'terjedelem', 'rendezett minta'],
      solution: `**Medián (középső érték):**

7 elem rendezett sorában a középső a **4. elem**, azaz **150 cm**.

**Terjedelem:**

$$R = x_{\\max} - x_{\\min} = 162 - 142 = \\mathbf{20}$$

**A helyes válasz: medián = 150, terjedelem = 20.**`
    },
    8: {
      contentSub: '4.3',
      thinkingSub: '2.4',
      title: 'Futóedzések — medián és terjedelem',
      difficulty: 5,
      scenario: 'Dóra nyolc egymást követő edzésen feljegyezte, hány kilométert futott. Az adatokat a táblázat mutatja.',
      question: 'Mennyi a nyolc táv **mediánjának** és **terjedelmének** a különbsége (medián − terjedelem)?',
      visual: {
        type: 'table',
        caption: 'Dóra futóedzései (km)',
        headers: ['1. nap', '2. nap', '3. nap', '4. nap', '5. nap', '6. nap', '7. nap', '8. nap'],
        rows: [
          ['4,2', '5,8', '3,6', '6,4', '5,0', '4,8', '6,1', '5,4']
        ]
      },
      options: ['2,2 km', '2,4 km', '2,6 km', '2,8 km'],
      answer: '2,4 km',
      keywords: ['medián', 'terjedelem', 'tizedes törtek'],
      solution: `Először növekvő sorrendbe rendezzük a 8 adatot:
$$3{,}6;\\quad 4{,}2;\\quad 4{,}8;\\quad \\mathbf{5{,}0};\\quad \\mathbf{5{,}4};\\quad 5{,}8;\\quad 6{,}1;\\quad 6{,}4$$

- **Medián** (páros elemszámnál a két középső átlaga):
  $$\\frac{5{,}0 + 5{,}4}{2} = 5{,}2 \\text{ km}$$
- **Terjedelem** (legnagyobb − legkisebb):
  $$6{,}4 - 3{,}6 = 2{,}8 \\text{ km}$$
- **Különbségük:** $5{,}2 - 2{,}8 = \\mathbf{2{,}4}$ km.

*A 2,8 km maga a terjedelem, a 2,2 km akkor adódik, ha a mediánt 5,0-nak vesszük.*`
    }
  }
};
