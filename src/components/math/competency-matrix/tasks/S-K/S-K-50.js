export default {
  id: 'S-K-50',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.8',
      thinkingSub: '3.2',
      title: 'Nyári tábor — pontosan egy sportág',
      difficulty: 7,
      scenario: 'Egy nyári táborban **32 gyerek** van. **19-en** fociznak, **17-en** kosárlabdáznak, és **4-en** egyik sportot sem választották.',
      question: 'Hány gyerek választotta **pontosan az egyik** sportot (tehát nem mindkettőt és nem is egyiket sem)?',
      options: ['8 gyerek', '16 gyerek', '20 gyerek', '28 gyerek'],
      answer: '20 gyerek',
      keywords: ['halmazok', 'Venn-diagram', 'pontosan egy'],
      solution: `Haladjunk lépésről lépésre:
1. Legalább az egyik sportot választók száma:
   32 − 4 = **28 gyerek**.
2. A két sportág létszámának összege: 19 + 17 = **36**, tehát aki mindkettőt választotta:
   36 − 28 = **8 gyerek**.
3. Csak egy sportot választók:
   - csak foci: 19 − 8 = 11 gyerek
   - csak kosárlabda: 17 − 8 = 9 gyerek
   Összesen: 11 + 9 = **20 gyerek** (vagy röviden: 28 − 8 = 20).

*Vigyázz: a 8 a mindkét sportot választók száma, a 28 pedig a legalább egyet választóké — a „pontosan egy” ezek különbsége!*`
    },
    6: {
      contentSub: '4.5',
      thinkingSub: '3.2',
      title: 'Tombola — legalább egy nyeremény',
      difficulty: 7,
      scenario: 'Egy tombolán 100 szelvényből **20 nyerő**. Péter **3 szelvényt** vesz (visszatevés nélkül).',
      question: 'Mennyi a valószínűsége, hogy Péter **legalább egy nyereményt** szerez? (Kerekítve 3 tizedesig.)',
      options: ['0,488', '0,512', '0,600', '0,720'],
      answer: '0,488',
      keywords: ['valószínűség', 'komplementer', 'visszatevés nélkül'],
      solution: `**Komplementer esemény:** egyik szelvény sem nyer.

Visszatevés nélkül a **80 nem nyerő** szelvényből kell 3-at húzni a **100 összesből**:

$$P(\\text{egyik sem}) = \\dfrac{80}{100} \\cdot \\dfrac{79}{99} \\cdot \\dfrac{78}{98}$$

Számítás: $\\dfrac{80 \\cdot 79 \\cdot 78}{100 \\cdot 99 \\cdot 98} = \\dfrac{492\\,960}{970\\,200} \\approx 0{,}5081$.

**Kedvező (legalább egy):**

$$P = 1 - 0{,}5081 \\approx \\mathbf{0{,}488}$$

**A helyes válasz: 0,488.**`
    },
    8: {
      contentSub: '4.5',
      thinkingSub: '3.2',
      title: 'Tombola — legalább egy nyeremény',
      difficulty: 7,
      scenario: 'Egy iskolai tombolán **15 szelvény** maradt az urnában, amelyek közül **3 nyerő**, a többi 12 üres. Lilla egyszerre **2 szelvényt** húz (visszatevés nélkül).',
      question: 'Mennyi a valószínűsége, hogy Lilla **legalább egy nyerő** szelvényt húz?',
      options: ['9/25', '13/35', '2/5', '22/35'],
      answer: '13/35',
      keywords: ['valószínűség', 'visszatevés nélkül', 'komplementer esemény', 'tombola'],
      solution: `A legegyszerűbb az ellentétes eseménnyel (komplementerrel) számolni: **egyik szelvény sem nyerő**.

- 1. húzás üres: $\\frac{12}{15} = \\frac{4}{5}$.
- 2. húzás is üres (visszatevés nélkül): $\\frac{11}{14}$.

$$P(\\text{0 nyerő}) = \\frac{4}{5} \\cdot \\frac{11}{14} = \\frac{44}{70} = \\frac{22}{35}.$$

Így a legalább egy nyeremény valószínűsége:
$$P(\\text{legalább 1 nyerő}) = 1 - \\frac{22}{35} = \\mathbf{\\frac{13}{35}}.$$

*A $\\frac{9}{25}$ visszatevéses húzással jön ki ($1 - (\\frac{4}{5})^2$), a $\\frac{2}{5}$ egyszerűen megduplázza az 1 húzás esélyét ($2 \\cdot \\frac{3}{15}$), a $\\frac{22}{35}$ pedig pont a nyeremény nélküli esély.*`
    }
  }
};
