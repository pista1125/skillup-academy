export default {
  id: 'S-A-36',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.3',
      thinkingSub: '2.4',
      title: 'Napi olvasási idő',
      difficulty: 5,
      scenario: 'Gergő öt napon át feljegyezte, hány percet olvasott délutánonként. Az adatai a táblázatban láthatók.',
      question: 'Mennyi a napi olvasási idők **átlaga**, és mennyi a **terjedelme** (a legnagyobb és a legkisebb érték különbsége)?',
      visual: {
        type: 'table',
        caption: 'Gergő olvasási ideje',
        headers: ['Nap', 'Hétfő', 'Kedd', 'Szerda', 'Csütörtök', 'Péntek'],
        rows: [
          ['Idő (perc)', '15', '25', '20', '35', '25']
        ]
      },
      options: [
        'Átlag: 24 perc, terjedelem: 20 perc',
        'Átlag: 25 perc, terjedelem: 20 perc',
        'Átlag: 24 perc, terjedelem: 15 perc',
        'Átlag: 20 perc, terjedelem: 24 perc'
      ],
      answer: 'Átlag: 24 perc, terjedelem: 20 perc',
      keywords: ['átlag', 'terjedelem', 'táblázat'],
      solution: `1. **Átlag:** Adjuk össze az 5 nap adatait, és osszuk el 5-tel!
15 + 25 + 20 + 35 + 25 = 120 perc.
120 : 5 = **24 perc**.

2. **Terjedelem:** A legnagyobb adat 35 perc, a legkisebb 15 perc.
35 − 15 = **20 perc**.`
    },
    6: {
      contentSub: '4.3',
      thinkingSub: '2.3',
      title: 'Összehasonlítás — átlag vs. medián',
      difficulty: 5,
      scenario: 'Öt jutalom értéke Ft-ban: $1000, 1500, 2000, 2500, 13000$.',
      question: 'Mennyivel **nagyobb az átlag a mediánnál**?',
      options: ['0 Ft', '1500 Ft', '2000 Ft', '2500 Ft'],
      answer: '2000 Ft',
      keywords: ['átlag', 'medián', 'outlier'],
      solution: `**Átlag:** $\\dfrac{1000+1500+2000+2500+13000}{5} = \\dfrac{20000}{5} = 4000$ Ft.

**Medián:** rendezve a középső = $2000$ Ft.

Különbség: $4000 - 2000 = \\mathbf{2000}$ Ft.

**A helyes válasz: 2000 Ft.**`
    },
    8: {
      contentSub: '4.3',
      thinkingSub: '2.4',
      title: 'Heti sportolás — átlag és medián',
      difficulty: 6,
      scenario: 'Tíz nyolcadikos diákot megkérdeztek, hány órát sportoltak a múlt héten. Az adatokat (órában) az alábbi pontdiagram ábrázolja.',
      question: 'Mennyivel nagyobb az adatsor átlaga a mediánjánál?',
      visual: {
        type: 'dotPlot',
        values: [2, 3, 3, 4, 4, 5, 5, 6, 6, 14],
        xMin: 1,
        xMax: 15,
        label: 'Heti sportolási idő (óra)'
      },
      options: ['0,2 óra', '0,7 óra', '1,2 óra', '12 óra'],
      answer: '0,7 óra',
      keywords: ['pontdiagram', 'átlag', 'medián', 'kiugró érték'],
      solution: `A 10 adat növekvő sorrendben: $2, 3, 3, 4, 4, 5, 5, 6, 6, 14$.

- **Átlag:** $\\dfrac{2 + 3 + 3 + 4 + 4 + 5 + 5 + 6 + 6 + 14}{10} = \\dfrac{52}{10} = 5{,}2$ óra.
- **Medián:** páros elemszámnál az 5. és 6. adat átlaga: $\\dfrac{4 + 5}{2} = 4{,}5$ óra.

A kettő különbsége:

$$5{,}2 - 4{,}5 = \\mathbf{0{,}7} \\text{ óra}$$

*A 12 óra az adatsor terjedelme ($14 - 2$), az 1,2 óra pedig akkor jön ki, ha a mediánt 4-nek vesszük.*`
    }
  }
};
