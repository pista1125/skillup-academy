export default {
  id: 'H-K-27',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.4.3',
      thinkingSub: '3.2',
      title: 'Bábszínházi széksorok',
      difficulty: 5,
      scenario: 'A bábszínház nézőterén **6 sor** van. Az 1. sorban **8 szék** áll, és minden következő sorban **2-vel több** szék van, mint az előzőben.',
      question: 'Hány szék van összesen a 6 sorban?',
      visual: {
        type: 'table',
        caption: 'Székek száma soronként',
        headers: ['Sor', '1. sor', '2. sor', '3. sor', '4. sor', '5. sor', '6. sor'],
        rows: [
          ['Székek', '8', '10', '12', '?', '?', '?']
        ]
      },
      options: ['60 szék', '72 szék', '78 szék', '84 szék'],
      answer: '78 szék',
      keywords: ['sorozat összege', 'szabálykövetés', 'táblázat'],
      solution: `Írjuk fel mind a 6 sor székeinek számát:
8, 10, 12, 14, 16, 18.

Párosítsuk az elsőt az utolsóval:
- 8 + 18 = 26
- 10 + 16 = 26
- 12 + 14 = 26

Három 26-os párunk van:
3 · 26 = **78 szék**.

*Vigyázz: ha csak 5 sort adsz össze, 60-at kapsz — számold meg, hogy mind a 6 sor benne legyen!*`
    },
    6: {
      contentSub: '2.4.3',
      thinkingSub: '3.2',
      title: 'Színházszékek összesen',
      difficulty: 6,
      scenario: 'A színházteremben az **1. sorban 20 szék** van, minden következő sorban **2-vel több**. Összesen **15 sor** van.',
      question: 'Hány **szék** van a teremben?',
      visual: {
        type: 'table',
        caption: 'Ülések',
        headers: ['Sor', '1', '2', '3', '...', '15'],
        rows: [
          ['Szék', '20', '22', '24', '...', '48']
        ]
      },
      options: ['480', '500', '510', '540'],
      answer: '510',
      keywords: ['sorozat', 'összeg'],
      solution: '$a_{15} = 20 + 14 \\cdot 2 = 48$. $S = \\dfrac{(20+48) \\cdot 15}{2} = \\mathbf{510}$.'
    },
    8: {
      contentSub: '2.4.3',
      thinkingSub: '3.2',
      title: 'Koncertterem ülőhelyei és bevétele',
      difficulty: 6,
      scenario: 'Egy új koncertteremben **12 sor** van. Az 1. sorban **16 szék** áll, és minden további sorban **2 székkel több**, mint az előzőben. Az első **4 sorba** a kiemelt jegy **6 000 Ft**, az 5–12. sorba a normál jegy **4 000 Ft**.',
      question: 'Mennyi a teljes jegybevétel teltház esetén?',
      visual: {
        type: 'table',
        caption: 'Koncertterem nézőtéri adatai',
        headers: ['Zóna', 'Sorok', 'Székek az 1. sorában', 'Jegyár'],
        rows: [
          ['Kiemelt', '1–4. sor', '16 db (+2 / sor)', '6 000 Ft'],
          ['Normál', '5–12. sor', '24 db (+2 / sor)', '4 000 Ft']
        ]
      },
      options: ['1 296 000 Ft', '1 448 000 Ft', '1 520 000 Ft', '1 620 000 Ft'],
      answer: '1 448 000 Ft',
      keywords: ['számtani sorozat', 'összeg', 'bevétel'],
      solution: `**1. Kiemelt zóna (1–4. sor):** a székek száma $16, 18, 20, 22$.
$$S_4 = \\frac{(16 + 22) \\cdot 4}{2} = 38 \\cdot 2 = 76\\text{ szék}.$$

**2. Összes szék (1–12. sor):** a 12. sorban $a_{12} = 16 + 11 \\cdot 2 = 38$ szék van.
$$S_{12} = \\frac{(16 + 38) \\cdot 12}{2} = 54 \\cdot 6 = 324\\text{ szék}.$$

**3. Normál zóna (5–12. sor):** $324 - 76 = 248$ szék.

**4. Teljes bevétel:**
$$76 \\cdot 6000 + 248 \\cdot 4000 = 456\\,000 + 992\\,000 = \\mathbf{1\\,448\\,000\\text{ Ft}}.$$

*Az 1 620 000 Ft az 5 000 Ft-os átlagár hibás alkalmazása ($324 \\cdot 5000$), pedig a két zónában nem azonos a székek száma.*`
    }
  }
};
