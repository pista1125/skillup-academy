export default {
  id: 'H-K-43',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.2.1',
      thinkingSub: '3.2',
      title: 'Két szakaszos biciklitúra',
      difficulty: 5,
      scenario: 'Ádámék **54 km** hosszú biciklitúrát terveznek. Az első **2 órában** óránként **12 km-t** tekernek, utána elfáradnak, és már csak óránként **10 km-t** haladnak.',
      question: 'Összesen hány óra alatt teszik meg az 54 km-es utat?',
      visual: {
        type: 'table',
        caption: 'A biciklitúra szakaszai',
        headers: ['Szakasz', 'Haladás', 'Időtartam'],
        rows: [
          ['1. szakasz', '12 km / óra', '2 óra'],
          ['2. szakasz', '10 km / óra', '? óra']
        ]
      },
      options: ['3 óra alatt', '4 óra alatt', '5 óra alatt', '6 óra alatt'],
      answer: '5 óra alatt',
      keywords: ['út és idő', 'arányosság', 'többlépéses'],
      solution: `Számoljuk ki lépésenként:

1. Az első 2 órában megtett út: 2 · 12 = **24 km**.
2. A hátralévő út: 54 − 24 = **30 km**.
3. Ennyi idő kell a 2. szakaszra: 30 : 10 = **3 óra**.
4. A teljes menetidő: 2 + 3 = **5 óra**.

*Vigyázz: a 3 óra csak a második szakasz ideje — az első 2 órát is hozzá kell adni!*`
    },
    6: {
      contentSub: '2.3.2',
      thinkingSub: '3.2',
      title: 'Kerékpártúra — átlagsebesség',
      difficulty: 6,
      scenario: 'Egy kerékpáros **2 órán át 18 km/h** sebességgel, majd **3 órán át 22 km/h** sebességgel halad.',
      question: 'Mekkora az **átlagsebessége** (km/h)?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: '1. szakasz',
            formula: '18 km/h · 2 h = 36 km',
            result: ''
          },
          {
            label: '2. szakasz',
            formula: '22 km/h · 3 h = 66 km',
            result: ''
          },
          {
            label: 'Átlag',
            formula: '102 km / 5 h',
            result: '?'
          }
        ]
      },
      options: ['19,4', '20', '20,4', '21'],
      answer: '20,4',
      keywords: ['átlagsebesség'],
      solution: '$(36 + 66) \\div 5 = 102 \\div 5 = \\mathbf{20{,}4}$ km/h.'
    },
    8: {
      contentSub: '2.2.1',
      thinkingSub: '3.2',
      title: 'Hegyikerékpár-túra átlagsebessége',
      difficulty: 7,
      scenario: 'Gergő kerékpárral teker fel egy **18 km** hosszú hegyi úton **12 km/h** átlagsebességgel, majd pihenő nélkül, ugyanazon az úton lefelé **36 km/h** átlagsebességgel gurul vissza a kiindulópontra.',
      question: 'Mennyi Gergő átlagsebessége a teljes oda-vissza útra?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Felfelé (18 km)',
            formula: 'v₁ = 12 km/h',
            result: 't₁ = ?'
          },
          {
            label: 'Lefelé (18 km)',
            formula: 'v₂ = 36 km/h',
            result: 't₂ = ?'
          }
        ]
      },
      options: ['18 km/h', '20 km/h', '21,6 km/h', '24 km/h'],
      answer: '18 km/h',
      keywords: ['átlagsebesség', 'mozgás', 'harmonikus közép'],
      solution: `Az átlagsebesség mindig az **összes út** és az **összes idő** hányadosa (nem a sebességek számtani közepe!).

**1. Felfelé eltelt idő:** $t_1 = \\frac{18}{12} = 1{,}5$ óra.

**2. Lefelé eltelt idő:** $t_2 = \\frac{18}{36} = 0{,}5$ óra.

**3. Teljes út és teljes idő:**
$$s_{\\text{össz}} = 18 + 18 = 36\\text{ km}, \\qquad t_{\\text{össz}} = 1{,}5 + 0{,}5 = 2\\text{ óra}.$$

**4. Átlagsebesség:**
$$v_{\\text{átlag}} = \\frac{36}{2} = \\mathbf{18\\text{ km/h}}.$$

*A 24 km/h a két sebesség számtani közepe ($(12 + 36) : 2$), de Gergő 3-szor annyi időt töltött a lassú hegymenettel, mint a gyors lejtmenettel.*`
    }
  }
};
