// ===== Réglages à modifier =====
const LEVELS = [
  { id: "c3", code: "3001", fr: "3e année du collège", ar: "الثالثة إعدادي" },
  { id: "tc", code: "5001", fr: "Tronc commun",        ar: "الجذع المشترك" },
  { id: "b1", code: "1001", fr: "1re année du bac",    ar: "الأولى باكالوريا" },
  { id: "b2", code: "1002", fr: "2e année du bac",     ar: "الثانية باكالوريا" },
];
const WHATSAPP = "212671395900";
const PRICE = { fr: "Tarifs : à préciser par M. Chlihi", ar: "الأثمنة: سيحددها الأستاذ الشليحي" };

// ===== Contenu : Mathématiques (Tronc commun) =====
const DATA_MATHS = {
  week: {
    current: [{ fr: "Équations, inéquations et systèmes", when: "Vendredi 25/12 · 17h00 → 18h30" }],
    next: [],
  },
  lessons: [
    {
      fr: "Équations et inéquations du premier degré",
      pages: [[
        { t: "h", x: "1. Équation du premier degré à une inconnue" },
        { t: "box", title: "Définition", x: "Une équation du premier degré s'écrit ax + b = 0, où a et b sont des réels donnés et x l'inconnue réelle." },
        { t: "h", x: "2. Résolution" },
        { t: "eq", x: "ax + b = 0   ⇔   ax = −b" },
        { t: "list", items: [
          "Si a ≠ 0 : x = −b / a, donc S = { −b / a }.",
          "Si a = 0 et b = 0 : tous les réels sont solutions, S = ℝ.",
          "Si a = 0 et b ≠ 0 : aucune solution, S = ∅.",
        ]},
        { t: "h", x: "3. Inéquation du premier degré" },
        { t: "p", x: "On étudie le signe de ax + b avec a ≠ 0. La racine est x₀ = −b / a." },
        { t: "table", head: true, rows: [
          ["x", "−∞", "−b / a", "+∞"],
          ["ax + b", "signe de −a", "0", "signe de a"],
        ]},
        { t: "box", title: "Règle", x: "Si a > 0, ax + b est négatif avant −b/a et positif après.\nSi a < 0, les signes sont inversés." },
        { t: "h", x: "4. Quotient" },
        { t: "eq", x: "A(x) / B(x) ≥ 0   avec   B(x) ≠ 0" },
        { t: "p", x: "On étudie le signe de A(x) et de B(x) séparément, puis on applique la règle des signes. Les valeurs qui annulent B(x) sont exclues de S." },
        { t: "note", x: "Ne jamais multiplier une inégalité par un nombre négatif sans changer son sens." },
      ]],
    },
    {
      fr: "Équations du second degré, irrationnelles, valeurs absolues et systèmes",
      pages: [
        [
          { t: "h", x: "I. Équation du second degré" },
          { t: "box", title: "Définition", x: "Une équation du second degré s'écrit :\n      a x² + b x + c = 0      avec a ≠ 0" },
          { t: "eq", x: "Δ = b² − 4ac" },
          { t: "table", head: true, rows: [
            ["Signe de Δ", "Solutions dans ℝ"],
            ["Δ > 0", "x₁ = (−b − √Δ) / (2a)   et   x₂ = (−b + √Δ) / (2a)"],
            ["Δ = 0", "x₀ = −b / (2a)   (solution double)"],
            ["Δ < 0", "aucune solution réelle : S = ∅"],
          ]},
          { t: "h", x: "II. Somme et produit des racines" },
          { t: "box", title: "Propriété (si Δ ≥ 0)", x: "x₁ + x₂ = −b / a\nx₁ × x₂ = c / a" },
          { t: "note", x: "Ces deux relations servent à vérifier une réponse sans refaire le calcul." },
          { t: "h", x: "III. Factorisation et signe du trinôme" },
          { t: "eq", x: "a x² + b x + c = a (x − x₁)(x − x₂)" },
          { t: "table", head: true, rows: [
            ["Intervalle", "Signe de a x² + b x + c"],
            ["x < x₁   ou   x > x₂", "signe de a"],
            ["x₁ < x < x₂", "signe de −a"],
            ["x = x₁   ou   x = x₂", "0"],
          ]},
          { t: "svg", x: '<svg viewBox="0 0 300 200" width="300" xmlns="http://www.w3.org/2000/svg" font-family="Cambria Math, serif" font-size="12"><line x1="0" y1="120" x2="300" y2="120" stroke="#1b2231" stroke-width="1"/><line x1="150" y1="0" x2="150" y2="200" stroke="#1b2231" stroke-width="1"/><polyline points="90,45 105,86.25 120,120 135,146.25 150,165 165,176.25 180,180 195,176.25 210,165 225,146.25 240,120 255,86.25 270,45" fill="none" stroke="#6a48cf" stroke-width="2.6"/><circle cx="120" cy="120" r="4" fill="#d97a22"/><text x="100" y="138" fill="#1b2231">x₁ = −1</text><circle cx="240" cy="120" r="4" fill="#d97a22"/><text x="226" y="138" fill="#1b2231">x₂ = 3</text><circle cx="180" cy="180" r="4" fill="#17876a"/><text x="186" y="194" fill="#1b2231">S(1 ; −4)</text><text x="196" y="30" fill="#6a48cf">y = x² − 2x − 3</text></svg>' },
          { t: "p", x: "Exemple : x² − 2x − 3 = 0.   Δ = 4 + 12 = 16.   x₁ = (2 − 4)/2 = −1   et   x₂ = (2 + 4)/2 = 3." },
          { t: "h", x: "IV. Équation dont on connaît les racines" },
          { t: "box", title: "Méthode", x: "Si S = x₁ + x₂ et P = x₁ × x₂, alors :\n      x² − S·x + P = 0" },
          { t: "p", x: "Exemple : x₁ = 2 et x₂ = −5.   S = −3 et P = −10, donc x² + 3x − 10 = 0." },
        ],
        [
          { t: "h", x: "V. Équations qui se ramènent au second degré" },
          { t: "box", title: "Équation bicarrée", x: "a x⁴ + b x² + c = 0.\nOn pose X = x² (avec X ≥ 0), on résout aX² + bX + c = 0, puis on revient à x." },
          { t: "p", x: "Exemple : x⁴ − 13x² + 36 = 0.   X² − 13X + 36 = 0   ⇒   X = 4 ou X = 9   ⇒   x = ±2 ou x = ±3." },
          { t: "box", title: "Produit nul", x: "A × B = 0   ⇔   A = 0   ou   B = 0" },
          { t: "p", x: "Exemple : x⁶ − 8x³ = 0   ⇔   x³ (x³ − 8) = 0   ⇔   x = 0  ou  x = 2." },
          { t: "h", x: "VI. Équations avec valeur absolue" },
          { t: "box", title: "Règles", x: "|A| = |B|   ⇔   A = B   ou   A = −B\n|A| = B   ⇔   B ≥ 0   et   (A = B   ou   A = −B)" },
          { t: "h", x: "VII. Équations irrationnelles" },
          { t: "box", title: "Méthode en 4 étapes", x: "1. Conditions : ce qui est sous une racine est ≥ 0, et le second membre est ≥ 0.\n2. Élever au carré.\n3. Résoudre l'équation obtenue.\n4. Vérifier : garder seulement les valeurs qui respectent les conditions." },
          { t: "eq", x: "√A = B   ⇔   B ≥ 0   et   A = B²" },
          { t: "note", x: "Erreur fréquente : oublier la condition B ≥ 0. Elle élimine souvent une solution fausse." },
        ],
        [
          { t: "h", x: "VIII. Systèmes" },
          { t: "sub", x: "1. Système non linéaire : substitution" },
          { t: "p", x: "Exemple : { x + y = 5 ; xy = 6 }.   Les nombres x et y sont les racines de X² − 5X + 6 = 0, donc X = 2 ou X = 3.   S = {(2 ; 3) ; (3 ; 2)}." },
          { t: "sub", x: "2. Système à 3 inconnues" },
          { t: "list", items: [
            "Éliminer une inconnue entre deux équations (E₁ et E₂).",
            "Éliminer la même inconnue entre deux autres équations (par exemple E₂ et E₃).",
            "On obtient un système de 2 inconnues : on le résout, puis on revient à la troisième inconnue.",
          ]},
          { t: "sub", x: "3. Système avec paramètre m" },
          { t: "box", title: "Méthode", x: "Calculer Δ = ab′ − a′b.\nSi Δ ≠ 0 : une solution unique, x = Δx / Δ et y = Δy / Δ.\nSi Δ = 0 : calculer Δx et Δy pour distinguer les cas (aucune solution ou une infinité)." },
          { t: "h", x: "IX. Méthode générale à retenir" },
          { t: "list", items: [
            "Équation du second degré : calculer Δ, puis les racines, ou utiliser la somme et le produit.",
            "Équation avec valeur absolue : étudier les cas selon le signe de ce qui est dans la valeur absolue.",
            "Équation irrationnelle : conditions, élévation au carré, puis vérification.",
            "Système : choisir substitution ou combinaison, puis vérifier dans les deux équations.",
          ]},
        ],
      ],
    },
  ],
  homework: [
    {
      fr: "Série 1 : équations et inéquations du premier degré",
      pages: [[
        { t: "exo", n: "Exercice 1", lvl: "facile", x: "Résoudre dans ℝ : 3x − 6 = 0" },
        { t: "sol", x: "3x = 6, donc x = 2.  S = {2}." },
        { t: "exo", n: "Exercice 2", lvl: "facile", x: "Résoudre dans ℝ : 5x + 2 = 3x − 8" },
        { t: "sol", x: "2x = −10, donc x = −5.  S = {−5}." },
        { t: "exo", n: "Exercice 3", lvl: "moyen", x: "Résoudre dans ℝ : 3(2x + 5) = 6x − 1" },
        { t: "sol", x: "6x + 15 = 6x − 1, donc 15 = −1 : impossible.  S = ∅." },
        { t: "exo", n: "Exercice 4", lvl: "moyen", x: "Résoudre dans ℝ : −3x + 6 ≤ 0" },
        { t: "sol", x: "−3x ≤ −6. En divisant par −3, le sens change : x ≥ 2.  S = [2 ; +∞[." },
        { t: "exo", n: "Exercice 5", lvl: "difficile", x: "Résoudre dans ℝ : (x − 1)(2x + 4) ≥ 0" },
        { t: "sol", x: "Les facteurs s'annulent en x = 1 et x = −2.\nPour x < −2 : (−)(−) = +.   Entre −2 et 1 : (−)(+) = −.   Pour x > 1 : (+)(+) = +.\nS = ]−∞ ; −2] ∪ [1 ; +∞[." },
        { t: "exo", n: "Exercice 6", lvl: "difficile", x: "Résoudre dans ℝ : (2 − 6x) / (3x − 2) ≤ 0 (préciser les valeurs interdites)." },
        { t: "sol", x: "Valeur interdite : x = 2/3.  Racine du numérateur : x = 1/3.\nPour x < 1/3 : quotient négatif.  Entre 1/3 et 2/3 : positif.  Pour x > 2/3 : négatif.\nS = ]−∞ ; 1/3] ∪ ]2/3 ; +∞[." },
        { t: "exo", n: "Exercice 7", lvl: "moyen", x: "Un père a 3 fois l'âge de son fils. Dans 10 ans, il aura 2 fois l'âge de son fils. Quel est l'âge de chacun ?\n(Poser f = âge du fils.)" },
        { t: "sol", x: "3f + 10 = 2(f + 10)  ⇒  f = 10.\nLe fils a 10 ans, le père a 30 ans.\nVérification : dans 10 ans, 40 = 2 × 20." },
      ]],
    },
    {
      fr: "Exercices : second degré, irrationnelles, valeurs absolues et systèmes",
      pages: [
        [
          { t: "exo", n: "Exercice 1", lvl: "moyen", x: "Résoudre dans ℝ les équations suivantes :\na)  x² − 2√2·x − 2 = 0\nb)  ½x² + x + 1 = 0\nc)  x² + x + ¼ = 0\nd)  (2x + 3)(x² − 4x + 3) = 0\ne)  (x² − x − 1)/(x + 2) = 2x + 3\nf)  (4x − 1)/(x + 3) = (8 − 5x)/(5x − 1)\ng)  x⁴ − 13x² + 36 = 0\nh)  x⁶ − 8x³ = 0\ni)  ((3 − 4x)/5)² − 2(3 − 4x) + 25 = 0\nj)  (3x − 4)/(x − 2) − 6(x − 2)/(3x + 4) = 1" },
          { t: "sol", b: [
            { t: "p", x: "a) Δ = 8 + 8 = 16, √Δ = 4.   x = (2√2 ± 4)/2 = √2 ± 2.   S = {√2 − 2 ; √2 + 2}." },
            { t: "p", x: "b) Multiplier par 2 :  x² + 2x + 2 = 0.   Δ = 4 − 8 = −4 < 0.   S = ∅." },
            { t: "p", x: "c) x² + x + ¼ = 0   ⇔   (x + ½)² = 0   ⇔   x = −½.   S = {−½}." },
            { t: "p", x: "d) Produit nul :  2x + 3 = 0   ⇒   x = −3/2.   Ou  x² − 4x + 3 = 0 :  Δ = 16 − 12 = 4,  x = (4 ± 2)/2.   Donc x = 1 ou x = 3.   S = {−3/2 ; 1 ; 3}." },
            { t: "p", x: "e) Condition : x ≠ −2.   x² − x − 1 = (2x + 3)(x + 2) = 2x² + 7x + 6   ⇔   x² + 8x + 7 = 0   ⇔   (x + 1)(x + 7) = 0.   x = −1 ou x = −7 (toutes deux ≠ −2).   S = {−7 ; −1}." },
            { t: "p", x: "f) Conditions : x ≠ −3 et x ≠ 1/5.   Produit en croix :  (4x − 1)(5x − 1) = (8 − 5x)(x + 3)   ⇔   20x² − 9x + 1 = −5x² − 7x + 24   ⇔   25x² − 2x − 23 = 0.   Δ = 4 + 2300 = 2304 = 48².   x = (2 ± 48)/50 :  x = 1  ou  x = −23/25.   S = {−23/25 ; 1}." },
            { t: "p", x: "g) Poser X = x² ≥ 0 :  X² − 13X + 36 = 0   ⇔   (X − 4)(X − 9) = 0.   X = 4 ou X = 9.   x = ±2 ou x = ±3.   S = {−3 ; −2 ; 2 ; 3}." },
            { t: "p", x: "h) x⁶ − 8x³ = 0   ⇔   x³(x³ − 8) = 0   ⇔   x = 0  ou  x³ = 8.   S = {0 ; 2}." },
            { t: "p", x: "i) Poser u = 3 − 4x :  (u/5)² − 2u + 25 = 0   ⇔   u² − 50u + 625 = 0   ⇔   (u − 25)² = 0.   u = 25, donc 3 − 4x = 25, x = −11/2.   S = {−11/2}." },
            { t: "p", x: "j) Conditions : x ≠ 2 et x ≠ −4/3.   On multiplie par (x − 2)(3x + 4) :  (3x − 4)(3x + 4) − 6(x − 2)² = (x − 2)(3x + 4)   ⇔   9x² − 16 − 6x² + 24x − 24 = 3x² − 2x − 8   ⇔   26x = 32   ⇔   x = 16/13.   S = {16/13}." },
          ]},
          { t: "exo", n: "Exercice 2", lvl: "facile", x: "Trouver la somme et le produit des racines de chacune des équations suivantes, sans les résoudre :\na)  (4x + 3)² − (3x + 1)² = 0\nb)  (2x − 1)(3x + 5) = 11\nc)  7 + x = (2x − 1)(3x − 2)\nd)  x² = √2 (3x − √2)" },
          { t: "sol", b: [
            { t: "p", x: "a) (4x + 3)² − (3x + 1)² = 16x² + 24x + 9 − 9x² − 6x − 1 = 7x² + 18x + 8 = 0.   Somme = −18/7 ;  produit = 8/7." },
            { t: "p", x: "b) 6x² + 10x − 3x − 5 = 11   ⇔   6x² + 7x − 16 = 0.   Somme = −7/6 ;  produit = −16/6 = −8/3." },
            { t: "p", x: "c) 7 + x = 6x² − 7x + 2   ⇔   6x² − 8x − 5 = 0.   Somme = 8/6 = 4/3 ;  produit = −5/6." },
            { t: "p", x: "d) x² = 3√2 x − 2   ⇔   x² − 3√2 x + 2 = 0.   Somme = 3√2 ;  produit = 2." },
          ]},
          { t: "exo", n: "Exercice 3", lvl: "facile", x: "Former l'équation du second degré ayant pour racines x₁ et x₂ dans les cas suivants :\na)  x₁ = −2  et  x₂ = 3\nb)  x₁ = −1/2  et  x₂ = 6\nc)  x₁ = 1/4  et  x₂ = −3/4" },
          { t: "sol", b: [
            { t: "p", x: "Méthode : x² − S·x + P = 0 avec S = x₁ + x₂ et P = x₁ × x₂." },
            { t: "p", x: "a) S = 1, P = −6   ⇒   x² − x − 6 = 0." },
            { t: "p", x: "b) S = 11/2, P = −3   ⇒   x² − (11/2)x − 3 = 0   ⇒   2x² − 11x − 6 = 0." },
            { t: "p", x: "c) S = −1/2, P = −3/16   ⇒   x² + ½x − 3/16 = 0   ⇒   16x² + 8x − 3 = 0." },
          ]},
          { t: "exo", n: "Exercice 4", lvl: "facile", x: "Résoudre dans ℝ les équations du second degré dont la somme S et le produit P des racines sont :\na)  S = 4 et P = 3\nb)  S = −2 et P = −35\nc)  S = −1/2 et P = −3/16" },
          { t: "sol", b: [
            { t: "p", x: "a) x² − 4x + 3 = 0   ⇔   (x − 1)(x − 3) = 0.   S = {1 ; 3}." },
            { t: "p", x: "b) x² + 2x − 35 = 0   ⇔   (x + 7)(x − 5) = 0.   S = {−7 ; 5}." },
            { t: "p", x: "c) 16x² + 8x − 3 = 0.   Δ = 64 + 192 = 256.   x = (−8 ± 16)/32 :  x = 1/4  ou  x = −3/4.   S = {−3/4 ; 1/4}." },
          ]},
          { t: "exo", n: "Exercice 5", lvl: "difficile", x: "Résoudre dans ℝ les inéquations suivantes :\na)  −5x² + 3x − 2 > 0\nb)  −x² + 4x + 5 ≥ 0\nc)  (x² − x − 4)/(2x² − x − 3) > 2\nd)  3x + 1/(2x) ≤ 5/2\ne)  (x − 5)(x² − 12x + 24) ≥ 0\nf)  1/(x − 2) + 1/(x + 2) ≥ 6/5\ng)  (3x + 2)² ≤ (x² + 6x + 2)²" },
          { t: "sol", b: [
            { t: "p", x: "a) 5x² − 3x + 2 < 0 ?   Δ = 9 − 40 = −31 < 0 et a = 5 > 0 : 5x² − 3x + 2 est toujours positif.   S = ∅." },
            { t: "p", x: "b) x² − 4x − 5 ≤ 0   ⇔   (x − 5)(x + 1) ≤ 0.   Racines −1 et 5, a > 0 : négatif entre les racines.   S = [−1 ; 5]." },
            { t: "p", x: "c) Factorisation : 2x² − x − 3 = (2x − 3)(x + 1).   Condition : x ≠ 3/2 et x ≠ −1.\n(x² − x − 4) − 2(2x² − x − 3) = −3x² + x + 2 = −(3x + 2)(x − 1).\nL'inéquation devient :  −(3x + 2)(x − 1) / ((2x − 3)(x + 1)) > 0." },
            { t: "table", head: true, rows: [
              ["Intervalle", "−∞ ; −1", "−1 ; −2/3", "−2/3 ; 1", "1 ; 3/2", "3/2 ; +∞"],
              ["Signe", "+", "−", "+", "−", "+"],
            ]},
            { t: "p", x: "Le quotient doit être strictement positif : S = ]−1 ; −2/3[ ∪ ]1 ; 3/2[.   (Les valeurs −2/3 et 1 annulent le numérateur, elles sont exclues ; −1 et 3/2 annulent le dénominateur.)" },
            { t: "p", x: "d) Condition : x ≠ 0.   3x + 1/(2x) − 5/2 ≤ 0   ⇔   (6x² − 5x + 1)/(2x) ≤ 0   ⇔   (2x − 1)(3x − 1)/(2x) ≤ 0." },
            { t: "table", head: true, rows: [
              ["Intervalle", "−∞ ; 0", "0 ; 1/3", "1/3 ; 1/2", "1/2 ; +∞"],
              ["Signe", "−", "+", "−", "+"],
            ]},
            { t: "p", x: "S = ]−∞ ; 0[ ∪ [1/3 ; 1/2]   (1/3 et 1/2 annulent le numérateur : inclus ; 0 est interdit)." },
            { t: "p", x: "e) Racines de x² − 12x + 24 : Δ = 48, x = 6 ± 2√3  (≈ 2,54 et 9,46).\nTableau de signes : (x − 5)(x² − 12x + 24) est négatif avant 6 − 2√3, positif entre 6 − 2√3 et 5, négatif entre 5 et 6 + 2√3, positif après.\nS = [6 − 2√3 ; 5] ∪ [6 + 2√3 ; +∞[." },
            { t: "p", x: "f) Conditions : x ≠ 2 et x ≠ −2.   1/(x − 2) + 1/(x + 2) = 2x/(x² − 4).   L'inéquation devient  2x/(x² − 4) − 6/5 ≥ 0   ⇔   (−6x² + 10x + 24)/(x² − 4) ≥ 0   ⇔   (3x² − 5x − 12)/(x² − 4) ≤ 0   ⇔   (x − 3)(3x + 4)/((x − 2)(x + 2)) ≤ 0." },
            { t: "table", head: true, rows: [
              ["Intervalle", "−∞ ; −2", "−2 ; −4/3", "−4/3 ; 2", "2 ; 3", "3 ; +∞"],
              ["Signe", "+", "−", "+", "−", "+"],
            ]},
            { t: "p", x: "S = ]−2 ; −4/3] ∪ ]2 ; 3]   (−4/3 et 3 annulent le numérateur : inclus ; −2 et 2 sont interdits)." },
            { t: "p", x: "g) (3x + 2)² ≤ (x² + 6x + 2)²   ⇔   (x² + 6x + 2)² − (3x + 2)² ≥ 0   ⇔   (x² + 3x)(x² + 9x + 4) ≥ 0   ⇔   x(x + 3)(x² + 9x + 4) ≥ 0.\nRacines de x² + 9x + 4 : (−9 ± √65)/2, soit environ −8,53 et −0,47.\nTableau : +  sur ]−∞ ; (−9−√65)/2], −  puis +  sur [−3 ; (−9+√65)/2], −  puis +  sur [0 ; +∞[.\nS = ]−∞ ; (−9−√65)/2] ∪ [−3 ; (−9+√65)/2] ∪ [0 ; +∞[." },
          ]},
        ],
        [
          { t: "exo", n: "Exercice 6", lvl: "difficile", x: "Résoudre dans ℝ les équations et inéquations irrationnelles suivantes :\na)  √(3x + 1) = 3 − x\nb)  √(3x² − 2x − 1) = x\nc)  √(x − 3) + √(x − 8) = 5\nd)  √(x − 2) = 3 − √(x + 1)\ne)  √(3x − 4) ≤ x + 2\nf)  √((x + 1)² + 3) > 3x + 2" },
          { t: "sol", b: [
            { t: "p", x: "a) Conditions : 3x + 1 ≥ 0 et 3 − x ≥ 0.   Carré :  3x + 1 = 9 − 6x + x²   ⇔   x² − 9x + 8 = 0   ⇔   (x − 1)(x − 8) = 0.   x = 1 ou x = 8.   x = 8 est refusé (3 − 8 < 0).   Vérification : √4 = 2 = 3 − 1 ✔.   S = {1}." },
            { t: "p", x: "b) Conditions : x ≥ 0.   Carré :  3x² − 2x − 1 = x²   ⇔   2x² − 2x − 1 = 0.   Δ = 4 + 8 = 12, x = (1 ± √3)/2.   Seule valeur ≥ 0 : (1 + √3)/2.   S = {(1 + √3)/2}." },
            { t: "p", x: "c) Condition : x ≥ 8.   On élève au carré :  x − 3 = (5 − √(x − 8))² = 25 − 10√(x − 8) + x − 8   ⇔   10√(x − 8) = 20   ⇔   √(x − 8) = 2   ⇔   x = 12.   Vérification : √9 + √4 = 5 ✔.   S = {12}." },
            { t: "p", x: "d) Condition : x ≥ 2.   Carré :  x − 2 = 9 − 6√(x + 1) + x + 1   ⇔   6√(x + 1) = 12   ⇔   √(x + 1) = 2   ⇔   x = 3.   Vérification : √1 = 1 = 3 − 2 ✔.   S = {3}." },
            { t: "p", x: "e) Condition : 3x − 4 ≥ 0, donc x ≥ 4/3.   Sur ce domaine, x + 2 > 0 : on élève au carré :  3x − 4 ≤ x² + 4x + 4   ⇔   x² + x + 8 ≥ 0.   Δ = 1 − 32 < 0 : toujours vrai.   S = [4/3 ; +∞[." },
            { t: "p", x: "f) Le membre de gauche est au moins √3 > 0.\nCas 1 : 3x + 2 < 0, soit x < −2/3 : l'inégalité est vraie.   S₁ = ]−∞ ; −2/3[.\nCas 2 : x ≥ −2/3 : les deux membres sont positifs, on élève au carré :  x² + 2x + 4 > 9x² + 12x + 4   ⇔   0 > 8x² + 10x   ⇔   2x(4x + 5) < 0   ⇔   x ∈ ]−5/4 ; 0[.   Avec x ≥ −2/3 : S₂ = [−2/3 ; 0[.\nS = S₁ ∪ S₂ = ]−∞ ; 0[." },
          ]},
          { t: "exo", n: "Exercice 7", lvl: "moyen", x: "Résoudre dans ℝ les équations et inéquations suivantes :\na)  |3 − 2x| + |x + 1| = 2\nb)  |6x² + 4x − 9| = 1\nc)  x² + 6 − |3 − x| = 9\nd)  |−3x² + x − 7| ≤ 9 − 2x\ne)  |2x − 5| − 3|x − 5| + |4 − x| ≥ 3x + 5" },
          { t: "sol", b: [
            { t: "p", x: "a) Valeurs critiques : x = −1 et x = 3/2.\nSi x < −1 :  (3 − 2x) − (x + 1) = 2   ⇒   x = 0 : refusé.\nSi −1 ≤ x < 3/2 :  (3 − 2x) + (x + 1) = 2   ⇒   x = 2 : refusé.\nSi x ≥ 3/2 :  (2x − 3) + (x + 1) = 2   ⇒   x = 4/3 : refusé (4/3 < 3/2).\nS = ∅." },
            { t: "p", x: "b) |A| = 1 ⇔ A = 1 ou A = −1.\nCas 1 : 6x² + 4x − 10 = 0   ⇔   3x² + 2x − 5 = 0   ⇔   (3x + 5)(x − 1) = 0   ⇒   x = 1 ou x = −5/3.\nCas 2 : 6x² + 4x − 8 = 0   ⇔   3x² + 2x − 4 = 0.   Δ = 4 + 48 = 52, x = (−1 ± √13)/3.\nS = {−5/3 ; 1 ; (−1 − √13)/3 ; (−1 + √13)/3}." },
            { t: "p", x: "c) x² − |3 − x| = 3.\nSi x ≥ 3 : |3 − x| = x − 3, donc x² − x = 0, x = 0 ou x = 1 : refusés.\nSi x < 3 : |3 − x| = 3 − x, donc x² + x − 6 = 0   ⇔   (x + 3)(x − 2) = 0   ⇒   x = −3 ou x = 2 : acceptés.\nS = {−3 ; 2}." },
            { t: "p", x: "d) Le trinôme 3x² − x + 7 a Δ = 1 − 84 < 0 : il est toujours positif, donc |−3x² + x − 7| = 3x² − x + 7.\n3x² − x + 7 ≤ 9 − 2x   ⇔   3x² + x − 2 ≤ 0   ⇔   (3x − 2)(x + 1) ≤ 0.\nS = [−1 ; 2/3]." },
            { t: "p", x: "e) Valeurs critiques : 5/2, 4, 5.\nSi x < 5/2 :  (5 − 2x) − 3(5 − x) + (4 − x) = −6 ≥ 3x + 5   ⇔   x ≤ −11/3 : accepté.\nSi 5/2 ≤ x < 4 :  (2x − 5) − 3(5 − x) + (4 − x) = 4x − 16 ≥ 3x + 5   ⇔   x ≥ 21 : refusé.\nSi 4 ≤ x < 5 :  (2x − 5) − 3(5 − x) + (x − 4) = 6x − 24 ≥ 3x + 5   ⇔   x ≥ 29/3 : refusé.\nSi x ≥ 5 :  (2x − 5) − 3(x − 5) + (x − 4) = 6 ≥ 3x + 5   ⇔   x ≤ 1/3 : refusé.\nS = ]−∞ ; −11/3]." },
          ]},
          { t: "exo", n: "Exercice 8", lvl: "moyen", x: "Résoudre dans ℝ² les systèmes suivants :\na)  { x + 2y = 8 ;  2x + y = −2 }\nb)  { 1/x + 2|y| = 3 ;  3/x − |y| = −5 }\nc)  { x²/y + y²/x = 0 ;  xy = −1 }\nd)  { x + 2y + z = 8 ;  x − y − z = −4 ;  x + 4y − 5z = −6 }\ne)  { x + y − z = 1 ;  x − y + z = 2 ;  −x + y + z = 3 }" },
          { t: "sol", b: [
            { t: "p", x: "a) De la première : x = 8 − 2y.   Dans la seconde :  2(8 − 2y) + y = −2   ⇔   −3y = −18   ⇔   y = 6, donc x = −4.   S = {(−4 ; 6)}.   Vérification : −4 + 12 = 8 ✔ et −8 + 6 = −2 ✔." },
            { t: "p", x: "b) Conditions : x ≠ 0 et y ≠ 0.   Poser X = 1/x et Y = |y| ≥ 0 :  { X + 2Y = 3 ; 3X − Y = −5 }.\nDe la seconde : Y = 3X + 5.   Dans la première : X + 6X + 10 = 3   ⇔   X = −1, donc x = −1.\nY = 3(−1) + 5 = 2, donc |y| = 2, y = 2 ou y = −2.\nS = {(−1 ; 2) ; (−1 ; −2)}.   Vérification : 1/(−1) + 2(2) = 3 ✔ et 3/(−1) − 2 = −5 ✔." },
            { t: "p", x: "c) Conditions : x ≠ 0 et y ≠ 0.   On multiplie la première équation par xy :  x³ + y³ = 0   ⇔   (x + y)(x² − xy + y²) = 0.\nAvec xy = −1, on a x² − xy + y² = x² + 1 + y² > 0, donc x + y = 0, soit y = −x.\nAlors xy = −x² = −1, donc x² = 1 : x = 1 ou x = −1.\nS = {(1 ; −1) ; (−1 ; 1)}.   Vérification : 1/(−1) + 1/1 = 0 ✔." },
            { t: "p", x: "d) Notons E₁, E₂, E₃ les trois équations.   E₁ − E₂ :  3y + 2z = 12   (A).   E₃ − E₂ :  5y − 4z = −2   (B).\nDe (A) : y = (12 − 2z)/3.   Dans (B) :  5(12 − 2z)/3 − 4z = −2   ⇔   60 − 10z − 12z = −6   ⇔   z = 3.   Alors y = 2, et x = 8 − 2y − z = 1.\nS = {(1 ; 2 ; 3)}.   Vérification : E₂ : 1 − 2 − 3 = −4 ✔   E₃ : 1 + 8 − 15 = −6 ✔." },
            { t: "p", x: "e) E₁ + E₂ :  2x = 3, donc x = 3/2.   E₂ + E₃ :  2z = 5, donc z = 5/2.   E₁ + E₃ :  2y = 4, donc y = 2.\nS = {(3/2 ; 2 ; 5/2)}.   Vérification : 3/2 + 2 − 5/2 = 1 ✔." },
          ]},
          { t: "exo", n: "Exercice 9", lvl: "difficile", x: "Résoudre et discuter, selon les valeurs du paramètre réel m, les systèmes suivants :\na)  { mx − y = 2 − m ;  3x + y = −5 }\nb)  { mx − 3y = 5 ;  3x + my = −1 }\nc)  { mx + 4y = 3m − 2 ;  x + my = m − 2 }" },
          { t: "sol", b: [
            { t: "p", x: "a) De la seconde : y = −5 − 3x.   Dans la première :  mx + 5 + 3x = 2 − m   ⇔   (m + 3)x = −(m + 3).\nSi m ≠ −3 : x = −1 et y = −2.   S = {(−1 ; −2)}.\nSi m = −3 : 0 · x = 0, tout x convient.   S = {(x ; −5 − 3x) / x ∈ ℝ}   (les deux droites sont confondues)." },
            { t: "p", x: "b) Δ = ab′ − a′b = m·m − 3·(−3) = m² + 9 > 0 pour tout m.   Donc une seule solution pour tout m :\nΔx = cb′ − c′b = 5m − (−1)(−3) = 5m − 3.   Δy = ac′ − a′c = −m − 15.\nx = (5m − 3)/(m² + 9),   y = −(m + 15)/(m² + 9).\nS = {((5m − 3)/(m² + 9) ; −(m + 15)/(m² + 9))}." },
            { t: "p", x: "c) Δ = m² − 4,   Δx = (3m − 2)m − (m − 2)·4 = 3m² − 6m + 8,   Δy = m(m − 2) − (3m − 2) = m² − 5m + 2.\nSi m ≠ 2 et m ≠ −2 : x = (3m² − 6m + 8)/(m² − 4),   y = (m² − 5m + 2)/(m² − 4).\nSi m = 2 : x + 2y = 2 et x + 2y = 0, contradiction : S = ∅.\nSi m = −2 : x − 2y = 4 et x − 2y = −4, contradiction : S = ∅." },
          ]},
        ],
        [
          { t: "exo", n: "Exercice 10", lvl: "moyen", x: "On donne le système :   { 3x + (m − 1)y = 6 ;  2x − 3y + 4 = 0 }\n1) Trouver la valeur de m pour laquelle le couple (1 ; 2) est solution du système.\n2) Résoudre le système pour m = 3, puis pour m = 1/3." },
          { t: "sol", b: [
            { t: "p", x: "1) Remplacer x = 1 et y = 2 dans la première équation :  3 + 2(m − 1) = 6   ⇔   2m + 1 = 6   ⇔   m = 5/2.\nVérification dans la seconde : 2(1) − 3(2) + 4 = 0 ✔ (toujours vrai).   Donc m = 5/2." },
            { t: "p", x: "2) Pour m = 3 :  { 3x + 2y = 6 ;  2x − 3y = −4 }.\nÉliminer y : (première × 3) + (seconde × 2) :  9x + 6y + 4x − 6y = 18 − 8   ⇔   13x = 10   ⇔   x = 10/13.\n3x + 2y = 6  ⇒  2y = 6 − 30/13 = 48/13  ⇒  y = 24/13.   S = {(10/13 ; 24/13)}.\nVérification : 2(10/13) − 3(24/13) = 20/13 − 72/13 = −4 ✔." },
            { t: "p", x: "Pour m = 1/3 :  3x − (2/3)y = 6, soit 9x − 2y = 18.   Système : { 9x − 2y = 18 ;  2x − 3y = −4 }.\nDe la première : y = (9x − 18)/2.   Dans la seconde :  2x − 3(9x − 18)/2 = −4   ⇔   4x − 27x + 54 = −8   ⇔   x = 62/23.\ny = (9 · 62/23 − 18)/2 = (558/23 − 414/23)/2 = 72/23.   S = {(62/23 ; 72/23)}.\nVérification : 2(62/23) − 3(72/23) = 124/23 − 216/23 = −4 ✔." },
          ]},
          { t: "exo", n: "Exercice 11", lvl: "difficile", x: "Résoudre graphiquement les systèmes d'inéquations suivants :\na)  { 3x + 2y < 3 ;  −x + y < −1 }\nb)  { 2x − 3y < 12 ;  3x + 2y ≥ 5 ;  7x + 9y < 49 }" },
          { t: "sol", b: [
            { t: "p", x: "a) Droites : (D₁) : 3x + 2y = 3 et (D₂) : y = x − 1, en pointillés (inégalités strictes).\nTest avec O(0 ; 0) : pour (D₁), 0 < 3 est vrai : la solution est du côté de O. Pour (D₂), 0 < −1 est faux : la solution est du côté opposé à O, c'est-à-dire sous (D₂).\nLes deux droites se coupent en A(1 ; 0).   La solution est la zone située sous (D₁) et sous (D₂), en pointillés : elle s'étend vers le bas." },
            { t: "svg", x: '<svg viewBox="0 0 300 260" width="300" xmlns="http://www.w3.org/2000/svg" font-family="Cambria Math, serif" font-size="12"><polygon points="160,80 266.7,240 0,240" fill="#2a6db5" fill-opacity="0.2"/><line x1="0" y1="80" x2="300" y2="80" stroke="#1b2231" stroke-width="1"/><line x1="120" y1="0" x2="120" y2="260" stroke="#1b2231" stroke-width="1"/><line x1="106.7" y1="0" x2="266.7" y2="240" stroke="#6a48cf" stroke-width="2.4" stroke-dasharray="6 4"/><line x1="0" y1="240" x2="240" y2="0" stroke="#17876a" stroke-width="2.4" stroke-dasharray="6 4"/><circle cx="160" cy="80" r="4" fill="#d97a22"/><text x="166" y="72" fill="#1b2231">A(1 ; 0)</text><text x="196" y="26" fill="#6a48cf">(D₁) : 3x + 2y = 3</text><text x="14" y="206" fill="#17876a">(D₂) : y = x − 1</text><text x="150" y="200" fill="#2a6db5">solution</text></svg>' },
            { t: "p", x: "b) Droites : (D₁) : 2x − 3y = 12 (pointillés), (D₂) : 3x + 2y = 5 (trait plein), (D₃) : 7x + 9y = 49 (pointillés).\nTest avec O : (D₁) : 0 < 12 vrai, la solution est au-dessus de (D₁). (D₂) : 0 ≥ 5 faux, la solution est au-dessus de (D₂). (D₃) : 0 < 49 vrai, la solution est sous (D₃).\nSommets : A = (D₁) ∩ (D₂) = (3 ; −2) ;   B = (D₂) ∩ (D₃) = (−53/13 ; 112/13) ;   C = (D₁) ∩ (D₃) = (85/13 ; 14/39)." },
            { t: "svg", x: '<svg viewBox="0 0 320 290" width="320" xmlns="http://www.w3.org/2000/svg" font-family="Cambria Math, serif" font-size="12"><polygon points="50.3,14.5 206,248 283.8,196.1" fill="#17876a" fill-opacity="0.22"/><line x1="0" y1="204" x2="320" y2="204" stroke="#1b2231" stroke-width="1"/><line x1="140" y1="0" x2="140" y2="290" stroke="#1b2231" stroke-width="1"/><line x1="50.3" y1="14.5" x2="206" y2="248" stroke="#6a48cf" stroke-width="2.6"/><line x1="206" y1="248" x2="283.8" y2="196.1" stroke="#2a6db5" stroke-width="2.4" stroke-dasharray="6 4"/><line x1="50.3" y1="14.5" x2="283.8" y2="196.1" stroke="#d97a22" stroke-width="2.4" stroke-dasharray="6 4"/><circle cx="206" cy="248" r="4" fill="#1b2231"/><text x="212" y="264" fill="#1b2231">A(3 ; −2)</text><circle cx="50.3" cy="14.5" r="4" fill="#1b2231"/><text x="56" y="12" fill="#1b2231">B</text><circle cx="283.8" cy="196.1" r="4" fill="#1b2231"/><text x="250" y="188" fill="#1b2231">C</text><text x="60" y="110" fill="#6a48cf">(D₂)</text><text x="236" y="236" fill="#2a6db5">(D₁)</text><text x="172" y="96" fill="#d97a22">(D₃)</text><text x="136" y="170" fill="#17876a">solution</text></svg>' },
          ]},
          { t: "exo", n: "Exercice 12", lvl: "moyen", x: "Trouver la valeur du réel a pour que les équations  x² + x + a = 0  et  x² + ax + 1 = 0  aient une racine réelle commune." },
          { t: "sol", b: [
            { t: "p", x: "Soit x₀ une racine commune. En soustrayant les deux équations :  (1 − a)x₀ + (a − 1) = 0   ⇔   (1 − a)(x₀ − 1) = 0." },
            { t: "p", x: "Cas a = 1 : les deux équations deviennent x² + x + 1 = 0, avec Δ = −3 < 0 : pas de racine réelle. Ce cas est refusé." },
            { t: "p", x: "Donc x₀ = 1. Dans la première équation :  1 + 1 + a = 0   ⇔   a = −2.\nVérification : x² + x − 2 = 0 a pour racines 1 et −2 ; x² − 2x + 1 = 0 a pour racine double 1. La racine commune est bien 1 ✔.\nRéponse : a = −2." },
          ]},
          { t: "exo", n: "Exercice 13", lvl: "difficile", x: "On considère l'équation (E) :   x − 2 = −x/(x + 1).\n1) Montrer que (E) admet deux solutions distinctes.\n2) Montrer que si m et n sont solutions de (E), alors 1/m + 1/n = −1." },
          { t: "sol", b: [
            { t: "p", x: "1) Condition : x ≠ −1. On multiplie par (x + 1) :  (x − 2)(x + 1) = −x   ⇔   x² − x − 2 + x = 0   ⇔   x² − 2 = 0   ⇔   x = √2  ou  x = −√2.\nLes deux valeurs sont différentes de −1 : (E) admet deux solutions distinctes." },
            { t: "p", x: "2) Les deux solutions sont m = √2 et n = −√2. Donc m + n = 0 et m × n = −2.\n1/m + 1/n = (m + n)/(m × n) = 0 / (−2) = 0." },
            { t: "note", x: "Attention : avec l'équation telle qu'elle est écrite ici, le résultat est 0 et non −1. Vérifiez l'énoncé original. Si l'équation est différente, envoyez-la moi et je refais ce calcul." },
          ]},
        ],
      ],
    },
  ],
  videos: [],
};

// ===== Contenu : Physique (Tronc commun) =====
const DATA_PHYSIQUE = {
  week: {
    current: [{ fr: "Équilibre d'un corps solide soumis à 2 forces ou à plusieurs forces", when: "Mercredi · Programme Tronc Commun" }],
    next: [],
  },
  lessons: [
    {
      fr: "Cours : Équilibre d'un corps solide soumis à 2 forces (Archimède & ressort)",
      pages: [
`Page 1 — Poussée d'Archimède

• Définition : action mécanique exercée par un fluide (masse volumique ρ) sur un solide de volume immergé Vim.

• Caractéristiques de la poussée d'Archimède (Fa) :
  - Point d'application : centre d'inertie du fluide déplacé.
  - Droite d'action : verticale.
  - Sens : vers le haut.
  - Intensité : Fa = ρ × Vim × g   (ρ en kg/m³, Vim en m³, g en N/kg).

• Remarque : dans l'air (ρ ≈ 1,3 kg/m³), la poussée d'Archimède est souvent négligeable.

Préparé par M. Chlihi`,
`Page 2 — Tension d'un ressort et équilibre sous 2 forces

• Tension d'un ressort (T) :
  T = k × |ΔL| = k × |Lf − Li|, où k est la constante de raideur (en N/m) et |ΔL| l'allongement (en m).

• Condition d'équilibre d'un solide soumis à 2 forces (F₁ et F₂) :
  1) Les deux forces ont la même droite d'action.
  2) Elles ont des sens opposés et la même intensité : F₁ = F₂.

Préparé par M. Chlihi`,
      ],
    },
    {
      fr: "Cours : Équilibre d'un corps solide soumis à 3 forces ou à n forces",
      pages: [
`Page 1 — Équilibre sous 3 forces non parallèles

• Pour qu'un solide soumis à trois forces non parallèles (F₁, F₂, F₃) soit en équilibre, il faut :
  1) Leurs droites d'action soient coplanaires et concourantes (se coupent en un même point).
  2) La somme vectorielle des trois forces soit nulle : F₁ + F₂ + F₃ = 0.

• Interprétation graphique : les vecteurs forces mis bout à bout forment un triangle fermé.

Préparé par M. Chlihi`,
`Page 2 — Équilibre sous n forces et projection analytique

• Cas général de n forces non parallèles à l'équilibre :
  Σ F_ext = 0.

• Projection sur un repère orthogonal (O, X, Y) :
  - Somme des projections sur (OX) : Σ Fx = 0.
  - Somme des projections sur (OY) : Σ Fy = 0.

Préparé par M. Chlihi`,
      ],
    },
  ],
  homework: [
    {
      fr: "Exercices 5 à 8 : poteau, poussée d'Archimède et ressort (corrigé détaillé)",
      pages: [
        [
          { t: "exo", n: "Exercice 5", lvl: "facile", x: "Étude d'équilibre d'un poteau. Un village doit être alimenté en électricité. Il faut vérifier si le terrain est suffisamment stable pour y implanter de nouveaux poteaux.\n1) Les poteaux ont une masse m = 1200 kg. Calculer leur poids.\n2) La réaction du sol R a une intensité R = 10 500 N. Représenter les vecteurs associés aux forces appliquées sur la figure. Échelle : 1 cm ↔ 3 000 N.\n3) Le poteau est-il en équilibre ? Justifier.\nDonnée : g = 10 N/kg." },
          { t: "sol", b: [
            { t: "p", x: "1) Poids :   P = m × g = 1200 × 10 = 12 000 N.   Vertical, vers le bas, appliqué au centre de gravité G." },
            { t: "p", x: "2) Forces appliquées au poteau :  le poids P (vers le bas, en G) et la réaction du sol R (vers le haut, en A).\nÉchelle 1 cm ↔ 3 000 N :   P ↔ 12 000 / 3 000 = 4 cm   ;   R ↔ 10 500 / 3 000 = 3,5 cm." },
            { t: "svg", x: `<svg viewBox="0 0 240 230" width="240" xmlns="http://www.w3.org/2000/svg" font-family="Cambria Math, serif" font-size="12"><line x1="40" y1="200" x2="160" y2="200" stroke="#1b2231" stroke-width="3"/><rect x="95" y="20" width="10" height="180" fill="#8a94a6"/><circle cx="100" cy="80" r="3" fill="#1b2231"/><text x="106" y="76" fill="#1b2231">G</text><circle cx="100" cy="200" r="3" fill="#1b2231"/><text x="106" y="216" fill="#1b2231">A</text><line x1="132" y1="80" x2="132" y2="200" stroke="#d97a22" stroke-width="3"/><polygon points="126,190 138,190 132,200" fill="#d97a22"/><text x="140" y="120" fill="#d97a22">P = 12 000 N</text><text x="140" y="134" fill="#d97a22">(4 cm)</text><line x1="72" y1="200" x2="72" y2="95" stroke="#17876a" stroke-width="3"/><polygon points="66,105 78,105 72,95" fill="#17876a"/><text x="4" y="60" fill="#17876a">R = 10 500 N</text><text x="4" y="74" fill="#17876a">(3,5 cm)</text></svg>` },
            { t: "p", x: "3) Un solide soumis à deux forces est en équilibre si R = P (même droite d'action, sens opposés, même intensité).\nIci R = 10 500 N et P = 12 000 N : R ≠ P.\nLa somme des forces vaut 12 000 − 10 500 = 1 500 N vers le bas : le poteau n'est pas en équilibre. Le terrain n'est pas assez stable pour ce poteau." },
          ]},
          { t: "exo", n: "Exercice 6", lvl: "moyen", x: "La poussée d'Archimède. On considère un glaçon cubique, un vase à trop plein rempli d'eau douce et une éprouvette graduée en cm³. On plonge doucement le cube de glace dans le vase : il flotte et l'éprouvette graduée reçoit 50 cm³ d'eau douce.\n1) Que représente le volume de 50 cm³ d'eau douce dans l'éprouvette ?\n2) Calculer la valeur de la poussée d'Archimède exercée sur le cube.\n3) En déduire le poids du glaçon.\n4) Calculer la masse du cube.\nDonnées : g = 10 N/kg ; ρ_eau = 1000 kg/m³." },
          { t: "sol", b: [
            { t: "p", x: "1) Les 50 cm³ d'eau recueillis dans l'éprouvette sont le volume d'eau déplacé par le cube. C'est le volume immergé du cube : Vim = 50 cm³." },
            { t: "p", x: "2) Vim = 50 cm³ = 50 × 10⁻⁶ m³ = 5 × 10⁻⁵ m³.\nFa = ρ_eau × Vim × g = 1000 × 5 × 10⁻⁵ × 10 = 0,5 N.\nVerticale, vers le haut, appliquée au centre de la partie immergée." },
            { t: "svg", x: `<svg viewBox="0 0 240 220" width="240" xmlns="http://www.w3.org/2000/svg" font-family="Cambria Math, serif" font-size="12"><rect x="20" y="110" width="200" height="90" fill="#9fd3ea" fill-opacity="0.7"/><line x1="20" y1="110" x2="220" y2="110" stroke="#2a6db5" stroke-width="2"/><text x="150" y="104" fill="#2a6db5">surface de l'eau</text><rect x="85" y="70" width="60" height="60" fill="#e9eef5" stroke="#1b2231" stroke-width="2"/><line x1="70" y1="120" x2="70" y2="55" stroke="#17876a" stroke-width="3"/><polygon points="64,65 76,65 70,55" fill="#17876a"/><text x="10" y="46" fill="#17876a">Fa = 0,5 N</text><line x1="190" y1="100" x2="190" y2="175" stroke="#d97a22" stroke-width="3"/><polygon points="184,165 196,165 190,175" fill="#d97a22"/><text x="150" y="190" fill="#d97a22">P = 0,5 N</text></svg>` },
            { t: "p", x: "3) Le cube flotte en équilibre : P = Fa = 0,5 N." },
            { t: "p", x: "4) m = P / g = 0,5 / 10 = 0,05 kg = 50 g.   La masse du cube est donc 50 g." },
          ]},
        ],
        [
          { t: "exo", n: "Exercice 7", lvl: "moyen", x: "La poussée d'Archimède exercée sur un pavé. Un pavé flotte à la surface de l'eau. Ses dimensions sont : h = 20 cm ; L = 60 cm ; l = 20 cm. Il émerge sur une hauteur h′ = 3 cm.\n1) Calculer le volume V′ de la partie immergée.\n2) Calculer la masse m′ d'eau déplacée.\n3) Calculer le poids P′ d'eau déplacée.\n4) En déduire la valeur du poids P du pavé.\n5) Calculer la masse m du pavé.\n6) Calculer le volume V du pavé.\n7) Préciser le matériau constituant le pavé.\nDonnées : ρ_eau = 1000 kg/m³ ; g = 10 N/kg.\nTableau des masses volumiques : polystyrène 11 ; bois 850 ; glace 920 ; aluminium 2700 ; fer 8000 (en kg/m³)." },
          { t: "sol", b: [
            { t: "p", x: "1) Hauteur immergée : h − h′ = 20 − 3 = 17 cm.\nV′ = L × l × (h − h′) = 60 × 20 × 17 = 20 400 cm³ = 0,0204 m³." },
            { t: "p", x: "2) m′ = ρ_eau × V′ = 1000 × 0,0204 = 20,4 kg." },
            { t: "p", x: "3) P′ = m′ × g = 20,4 × 10 = 204 N." },
            { t: "p", x: "4) Le pavé flotte en équilibre : P = P′ = 204 N." },
            { t: "p", x: "5) m = P / g = 204 / 10 = 20,4 kg." },
            { t: "p", x: "6) V = L × l × h = 60 × 20 × 20 = 24 000 cm³ = 0,024 m³." },
            { t: "p", x: "7) Masse volumique du pavé : ρ = m / V = 20,4 / 0,024 = 850 kg/m³.   D'après le tableau, c'est le bois (850 kg/m³)." },
            { t: "svg", x: `<svg viewBox="0 0 280 190" width="280" xmlns="http://www.w3.org/2000/svg" font-family="Cambria Math, serif" font-size="12"><rect x="20" y="100" width="220" height="70" fill="#9fd3ea" fill-opacity="0.6"/><line x1="20" y1="100" x2="240" y2="100" stroke="#2a6db5" stroke-width="2"/><rect x="80" y="91" width="100" height="60" fill="#d97a22" stroke="#1b2231" stroke-width="1.5"/><line x1="200" y1="91" x2="200" y2="100" stroke="#1b2231" stroke-width="1.5"/><text x="206" y="98" fill="#1b2231">h′ = 3 cm</text><text x="130" y="186" text-anchor="middle" fill="#2a6db5">eau : ρ = 1000 kg/m³</text></svg>` },
            { t: "note", x: "Schéma vu de face, non à l'échelle. Les dimensions de calcul sont celles de l'énoncé." },
          ]},
          { t: "exo", n: "Exercice 8", lvl: "difficile", x: "La valeur de la poussée d'Archimède à l'aide d'un ressort. Un corps de masse m = 240 g est accroché à un dynamomètre à ressort. L'allongement du ressort est 4 cm lorsque le corps est dans l'air.\n1) Calculer le poids du corps.\n2) Que représente l'indication donnée par le dynamomètre ? Quelle est sa valeur ? Justifier.\n3) Déduire la valeur de la constante de raideur K du ressort.\nLorsqu'on plonge le corps entièrement dans un liquide contenu dans un vase gradué, l'allongement du ressort devient 3,8 cm et le niveau du liquide monte de 20 cm³.\n4) Calculer la masse volumique du corps.\nDonnée : g = 10 N/kg." },
          { t: "sol", b: [
            { t: "p", x: "1) P = m × g = 0,240 × 10 = 2,4 N." },
            { t: "p", x: "2) L'indication du dynamomètre représente la tension du ressort T. Dans l'air, le corps est en équilibre sous deux forces : T = P.   Donc T = 2,4 N." },
            { t: "p", x: "3) T = K × Δl   ⇒   K = T / Δl = 2,4 / 0,04 = 60 N/m." },
            { t: "svg", x: `<svg viewBox="0 0 240 260" width="240" xmlns="http://www.w3.org/2000/svg" font-family="Cambria Math, serif" font-size="12"><line x1="120" y1="8" x2="120" y2="30" stroke="#1b2231" stroke-width="3"/><polyline points="120,30 120,36 110,44 130,52 110,60 130,68 110,76 130,84 110,92 130,100 120,108 120,128" fill="none" stroke="#1b2231" stroke-width="2"/><rect x="60" y="130" width="120" height="80" rx="6" fill="#9fd3ea" fill-opacity="0.5" stroke="#2a6db5" stroke-width="2"/><rect x="100" y="138" width="40" height="40" fill="#2a6db5" stroke="#1b2231"/><line x1="82" y1="178" x2="82" y2="146" stroke="#17876a" stroke-width="3"/><polygon points="76,156 88,156 82,146" fill="#17876a"/><text x="92" y="162" fill="#17876a">Fa</text><text x="10" y="230" font-size="11" fill="#1b2231">P = 2,4 N   (poids)</text><text x="10" y="244" font-size="11" fill="#1b2231">T′ = 2,28 N   (ressort, corps dans le liquide)</text><text x="10" y="258" font-size="11" fill="#17876a">Fa = 0,12 N   (poussée d'Archimède)</text></svg>` },
            { t: "p", x: "4) Dans le liquide : T′ = K × Δl′ = 60 × 0,038 = 2,28 N.\nÉquilibre : T′ + Fa = P   ⇒   Fa = 2,4 − 2,28 = 0,12 N.\nMasse volumique : on utilise le volume lu sur le vase, V = 20 cm³ = 2 × 10⁻⁵ m³.\nρ_corps = m / V = 240 g / 20 cm³ = 12 g/cm³ = 12 000 kg/m³." },
            { t: "note", x: "Attention, données à vérifier : la poussée calculée avec l'allongement (Fa = 0,12 N) donne un volume de 12 cm³, et non 20 cm³. Les deux valeurs ne concordent pas. Vérifiez l'énoncé (3,8 cm ou 20 cm³) avant de le donner aux élèves. De plus, 12 000 kg/m³ est une masse volumique très élevée : elle est plausible seulement pour un métal très dense." },
          ]},
        ],
      ],
    },
    {
      fr: "Série d'exercices corrigés : Poussée d'Archimède et ressorts",
      pages: [
`Page 1 — Énoncés (sphères, boule dans le mercure, ressort)

• Ex. 1 : Deux sphères de rayon r = 20 cm (bois ρ = 700 kg/m³ ; acier ρ = 7800 kg/m³) dans l'eau (ρ_eau = 1000 kg/m³, g = 10 N/kg). Calculer P, Fa (immergées), dire si elles flottent, et la fraction immergée.
• Ex. 2 : Boule de fer (d₁ = 7,25) dans du mercure (d₂ = 13,6). Montrer qu'elle est partiellement immergée et calculer V₁ / V (volume émergé / volume total).
• Ex. 3 : Ressort (k = 50 N/m) portant une masse m = 500 g à l'équilibre (g = 10 N/kg). Calculer P et ΔL.

Préparé par M. Chlihi`,
`Page 2 — Corrigé détaillé (Exercices 1 à 3)

• Ex. 1 : V = (4/3)π(0,20)³ ≈ 0,0335 m³.
  P(bois) ≈ 235 N ; P(acier) ≈ 2 610 N ; Fa(eau) ≈ 335 N.
  Seul le bois flotte : Vim / V = 700 / 1000 = 0,70 (70 %).
• Ex. 2 : d₁ < d₂ ⇒ partiellement immergée. Vim / V = 7,25 / 13,6 ≈ 0,533 ⇒ V₁ / V ≈ 0,467 (46,7 %).
• Ex. 3 : P = 0,5 × 10 = 5 N ; ΔL = 5 / 50 = 0,10 m = 10 cm.

Préparé par M. Chlihi`,
      ],
    },
    {
      fr: "Série d'exercices corrigés : Équilibre sous 3 forces",
      pages: [
`Page 1 — Énoncés (nœud, deux fils, bille, disque)

• Ex. 4 : Nœud portant m = 500 g, fil à α = 60° (gauche), ressort à β = 30° (droite) allongé de ΔL = 5 cm (g = 10 N/kg). Calculer k, T_ressort et T_fil.
• Ex. 5 : Masse m = 200 g tenue par fil f₁ (30° avec la verticale) et fil f₂ horizontal (g = 10 N/kg). Calculer F₁ et F₂.
• Ex. 6 : Bille de poids P = 2,5 N, fil à 65° avec la verticale, ressort horizontal (L₀ = 10 cm, k = 250 N/m). Calculer T, F_ressort, x et la longueur finale.
• Ex. 7 : Disque m = 300 g, tension du ressort T₁ = 4 N, fil T₂ (g = 10 N/kg). Identifier les forces et déterminer T₂ et son angle.

Préparé par M. Chlihi`,
`Page 2 — Corrigé détaillé (Exercices 4 à 7)

• Ex. 4 : T_ressort = 2,5 N ⇒ k = 2,5 / 0,05 = 50 N/m ; T_fil ≈ 4,33 N.
• Ex. 5 : P = 2 N ; F₁ = 2 / cos 30° ≈ 2,31 N ; F₂ = 2,31 × sin 30° ≈ 1,15 N.
• Ex. 6 : T = 2,5 / cos 65° ≈ 5,92 N ; F ≈ 5,36 N ; x ≈ 2,14 cm ⇒ L ≈ 12,1 cm.
• Ex. 7 : P = 3 N ; T₂ = √(4² + 3²) = 5 N ; tan θ = 4/3 ⇒ θ ≈ 53°.

Préparé par M. Chlihi`,
      ],
    },
  ],
  videos: [],
};

// ===== Contenu : Chimie (Tronc commun) =====
const DATA_CHIMIE = {
  week: { current: [], next: [] },
  lessons: [
    {
      fr: "Cours : Évolution historique du modèle de l'atome",
      pages: [
`Page 1 — De l'Antiquité à Dalton et Thomson

• Démocrite (Ve s. av. J.-C.) : la matière est composée de particules indivisibles (atomes) séparées par du vide.
• Aristote : défense de la matière continue et des 4 éléments (terre, eau, air, feu).
• John Dalton (1803) : matière formée d'atomes ; atomes d'un même élément identiques.
• J.J. Thomson (1897–1904) : découverte de l'électron (charge négative) et modèle du « plum-pudding ».

Préparé par M. Chlihi`,
`Page 2 — Rutherford, Bohr, Chadwick et modèle actuel

• Ernest Rutherford (1911) : expérience de la feuille d'or ; noyau positif très petit et dense ; structure lacunaire (rA / rN ≈ 10⁵).
• Niels Bohr (1913) : électrons répartis sur des orbites ou couches déterminées.
• James Chadwick (1932) : découverte du neutron.
• Modèle actuel : noyau chargé positivement entouré d'un nuage électronique (Schrödinger).

Préparé par M. Chlihi`,
      ],
    },
    {
      fr: "Cours : Structure de l'atome, ions, isotopes et répartition électronique",
      pages: [
`Page 1 — Constituants, symbole, masse et taille

• Électron (e⁻) : q = −e = −1,6·10⁻¹⁹ C ; m ≈ 9,1·10⁻³¹ kg.
• Proton (p) : q = +e = +1,6·10⁻¹⁹ C ; m ≈ 1,673·10⁻²⁷ kg.
• Neutron (n) : q = 0 C ; m ≈ 1,675·10⁻²⁷ kg. (Protons + neutrons = nucléons.)
• Symbole ᴬ_Z X : Z = numéro atomique (protons), A = nombre de nucléons, N = A − Z (neutrons).
• Électroneutralité : un atome possède Z électrons.
• Masse concentrée dans le noyau : m ≈ A × 1,67·10⁻²⁷ kg ; rA / rN = 10⁵ (atome lacunaire).

Préparé par M. Chlihi`,
`Page 2 — Isotopes, ions et couches K, L, M

• Isotopes : même Z, nombres de nucléons A différents (ex. : ¹²C, ¹³C, ¹⁴C).
• Ions monoatomiques : gain ou perte d'électrons (cation +, anion −) ; Z reste constant.
• Élément chimique : ensemble des entités de même Z ; conservé lors des transformations chimiques.
• Répartition électronique (Z ≤ 18) : K (max 2 e⁻), L (max 8 e⁻), M (max 8 e⁻), dans l'ordre K → L → M.
• Couche externe : dernière couche occupée ; ses électrons sont les électrons de valence.

Préparé par M. Chlihi`,
      ],
    },
  ],
  homework: [
    {
      fr: "Série d'exercices corrigés : Structure de l'atome, ions et isotopes",
      pages: [
`Page 1 — Énoncés des exercices

• Ex. 1 : Atome de chlore ³⁵₁₇Cl — Donner Z, A, N, le nombre d'électrons et la structure électronique.
• Ex. 2 : Ion magnésium Mg²⁺ (A = 24, Z = 12) — Donner le nombre d'électrons, la structure électronique et N.
• Ex. 3 : Isotopes ¹²C, ¹³C, ¹⁴C — Donner N de chacun, définir « isotope » et indiquer le plus abondant.
• Ex. 4 : Masse approchée de ⁶³Cu (m_nucléon = 1,67·10⁻²⁷ kg) et rapport rA / rN (10⁻¹⁰ / 10⁻¹⁵).

Préparé par M. Chlihi`,
`Page 2 — Corrigé détaillé (Exercices 1 à 4)

• Ex. 1 : Z = 17, A = 35, N = 18 ; 17 électrons ; (K)² (L)⁸ (M)⁷.
• Ex. 2 : 12 − 2 = 10 électrons ; (K)² (L)⁸ ; N = 24 − 12 = 12 neutrons.
• Ex. 3 : N = 6, 7 et 8 ; même Z et A différent ; ¹²C est le plus abondant (~98,9 %).
• Ex. 4 : m ≈ 63 × 1,67·10⁻²⁷ ≈ 1,05·10⁻²⁵ kg ; rA / rN = 10⁵ (structure lacunaire).

Préparé par M. Chlihi`,
      ],
    },
    {
      fr: "Série d'exercices corrigés : Couches électroniques et conservation",
      pages: [
`Page 1 — Énoncés des exercices

• Ex. 5 : Donner le nombre d'électrons et la structure électronique de Al³⁺ (Z = 13), S²⁻ (Z = 16) et F⁻ (Z = 9).
• Ex. 6 : Atome de structure (K)² (L)⁸ (M)⁷ — Donner Z, la couche externe et le nombre d'électrons de valence.
• Ex. 7 : Transformations du cuivre (Cu → Cu²⁺ → Cu(OH)₂ → CuO → Cu) — Que conclure sur l'élément cuivre ?

Préparé par M. Chlihi`,
`Page 2 — Corrigé détaillé (Exercices 5 à 7)

• Ex. 5 : Al³⁺ : 10 e⁻, (K)²(L)⁸ ; S²⁻ : 18 e⁻, (K)²(L)⁸(M)⁸ ; F⁻ : 10 e⁻, (K)²(L)⁸.
• Ex. 6 : Z = 17 (chlore) ; couche externe M ; 7 électrons de valence.
• Ex. 7 : L'élément cuivre (Z = 29) est conservé tout au long des transformations chimiques.

Préparé par M. Chlihi`,
      ],
    },
  ],
  videos: [],
};

// ===== Assemblage des niveaux et des matières =====
const DATA = {
  tc: {
    maths: DATA_MATHS,
    physique: DATA_PHYSIQUE,
    chimie: DATA_CHIMIE,
  },
};

// ===== Textes =====
const T = {
  fr: {
    eyebrow: "Espace élèves", heroTitle: "Cours de M. Chlihi",
    heroSub: "Mathématiques, physique et chimie, de la 3e année du collège au 2e bac.",
    chipMath: "Mathématiques", chipPhys: "Physique", chipChem: "Chimie",
    chooseLevel: "Choisissez votre niveau", quit: "Quitter", levelWord: "Niveau", lockText: "🔒 Entrer le code",
    secWeek: "Programme de la semaine", secLessons: "Cours", secHomework: "Exercices", secVideos: "Vidéos utiles",
    subjMaths: "Mathématiques", subjPhys: "Physique", subjChem: "Chimie",
    pickSubject: "Choisissez une matière ci-dessus.",
    codeHint: "Entrez le code secret que M. Chlihi vous a remis.", cancel: "Annuler", enter: "Entrer",
    wrongCode: "Code incorrect. Réessayez.",
    weekCur: "Semaine en cours", weekNext: "Semaine prochaine",
    noWeek: "Pas encore de programme", noLessons: "Pas encore de cours", noHomework: "Pas encore d'exercices", noVideos: "Pas encore de vidéos",
    seeVideo: "▶ Voir la vidéo", openDoc: "📄 Ouvrir", seeSol: "▼ Voir la solution",
    pageWord: "Page", ofWord: "sur", authorSig: "M. Chlihi",
    dlPdf: "⬇ Télécharger PDF", printDoc: "🖨 Imprimer", closeDoc: "✕ Fermer",
    enrolTitle: "Inscription", enrolText: "Vous voulez rejoindre les cours ? Écrivez-nous sur WhatsApp.",
    enrolBtn: "Écrire sur WhatsApp", price: PRICE.fr,
    lvFacile: "Facile", lvMoyen: "Moyen", lvDifficile: "Difficile",
  },
  ar: {
    eyebrow: "فضاء التلاميذ", heroTitle: "دروس الأستاذ الشليحي",
    heroSub: "الرياضيات والفيزياء والكيمياء، من الثالثة إعدادي حتى الثانية باكالوريا.",
    chipMath: "الرياضيات", chipPhys: "الفيزياء", chipChem: "الكيمياء",
    chooseLevel: "اختر مستواك", quit: "خروج", levelWord: "المستوى", lockText: "🔒 أدخل الرمز",
    secWeek: "برنامج الأسبوع", secLessons: "الدروس", secHomework: "التمارين", secVideos: "فيديوهات مفيدة",
    subjMaths: "الرياضيات", subjPhys: "الفيزياء", subjChem: "الكيمياء",
    pickSubject: "اختر مادة من الأعلى.",
    codeHint: "أدخل الرمز السري الذي أعطاك إياه الأستاذ.", cancel: "إلغاء", enter: "دخول",
    wrongCode: "الرمز غير صحيح، حاول من جديد.",
    weekCur: "الأسبوع الحالي", weekNext: "الأسبوع المقبل",
    noWeek: "لا يوجد برنامج بعد", noLessons: "لا توجد دروس بعد", noHomework: "لا توجد تمارين بعد", noVideos: "لا توجد فيديوهات بعد",
    seeVideo: "▶ شاهد الفيديو", openDoc: "📄 فتح", seeSol: "▼ عرض الحل",
    pageWord: "صفحة", ofWord: "من", authorSig: "الأستاذ الشليحي",
    dlPdf: "⬇ تحميل PDF", printDoc: "🖨 طباعة", closeDoc: "✕ إغلاق",
    enrolTitle: "التسجيل", enrolText: "تريد الالتحاق بالدروس؟ راسلنا عبر واتساب.",
    enrolBtn: "راسل على واتساب", price: PRICE.ar,
    lvFacile: "سهل", lvMoyen: "متوسط", lvDifficile: "صعب",
  },
};

const SUBJECTS = ["maths", "physique", "chimie"];
const SUBJ_COLOR = { maths: "#6a48cf", physique: "#2a6db5", chimie: "#17876a" };

// ===== Logique =====
const state = { lang: "fr", level: null, subject: null, section: "lessons" };
let currentDoc = null;
let currentKind = "lessons";
const $ = (id) => document.getElementById(id);
const tr = (k) => (T[state.lang] && T[state.lang][k]) || T.fr[k] || k;
const subjLabel = (k) => (k ? tr({ maths: "subjMaths", physique: "subjPhys", chimie: "subjChem" }[k]) : "");

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

function applyLang(lang) {
  state.lang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  document.querySelectorAll("[data-t]").forEach((n) => { n.textContent = tr(n.dataset.t); });
  $("waLink").href = "https://wa.me/" + WHATSAPP;
  buildLevels();
  if (state.level) openPanel();
  if (currentDoc) openDocModal(currentDoc, currentKind);
}

function buildLevels() {
  const box = $("levels");
  box.replaceChildren();
  LEVELS.forEach((lv, i) => {
    const b = el("button", "level");
    b.type = "button";
    b.append(
      el("span", "num", tr("levelWord") + " " + (i + 1)),
      el("span", "name", lv[state.lang]),
      el("span", "lock", tr("lockText"))
    );
    b.onclick = () => askCode(lv);
    box.appendChild(b);
  });
}

// ----- Code secret -----
let pendingLevel = null;
function askCode(lv) {
  pendingLevel = lv;
  $("dlgTitle").textContent = lv[state.lang];
  $("codeInput").value = "";
  $("codeErr").textContent = "";
  $("overlay").hidden = false;
  setTimeout(() => $("codeInput").focus(), 0);
}
function closeCodeDialog() {
  $("overlay").hidden = true;
  pendingLevel = null;
}
$("cancelBtn").onclick = closeCodeDialog;
$("codeForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!pendingLevel) return;
  if ($("codeInput").value.trim() === pendingLevel.code) {
    state.level = pendingLevel.id;
    state.subject = null;
    state.section = "lessons";
    closeCodeDialog();
    openPanel();
  } else {
    $("codeErr").textContent = tr("wrongCode");
  }
});

// ----- Panneau du niveau -----
function openPanel() {
  const lv = LEVELS.find((l) => l.id === state.level);
  if (!lv) return;
  $("panel").hidden = false;
  $("panelTitle").textContent = lv[state.lang];

  const st = $("subjTabs");
  st.replaceChildren();
  SUBJECTS.forEach((k) => {
    const b = el("button", "tab", subjLabel(k));
    b.type = "button";
    b.dataset.s = k;
    b.setAttribute("aria-pressed", String(k === state.subject));
    b.onclick = () => { state.subject = k; state.section = "lessons"; openPanel(); };
    st.appendChild(b);
  });

  $("sectionTabs").hidden = !state.subject;
  document.querySelectorAll("#sectionTabs .tab").forEach((b) => {
    b.setAttribute("aria-pressed", String(b.dataset.k === state.section));
  });

  renderContent();
  $("panel").scrollIntoView({ behavior: "smooth", block: "start" });
}

function weekItem(it) {
  const d = el("div", "item");
  d.appendChild(el("h3", null, it[state.lang] || it.fr));
  if (it.when) d.appendChild(el("div", "meta", "📅 " + it.when));
  return d;
}

function docButton(doc, kind, idx) {
  const b = el("button", "doc-title-btn");
  b.type = "button";
  const main = el("span", "doc-main");
  const n = (doc.pages || []).length;
  const kicker = (kind === "lessons" ? tr("secLessons") : tr("secHomework")) + " " + String(idx + 1).padStart(2, "0") +
    (n ? " · " + n + " " + tr("pageWord") + (n > 1 ? "s" : "") : "");
  main.append(el("span", "doc-kicker", kicker), el("span", "doc-heading", doc[state.lang] || doc.fr));
  b.append(main, el("span", "doc-badge", tr("openDoc")));
  b.onclick = () => openDocModal(doc, kind);
  return b;
}

function renderContent() {
  const box = $("content");
  box.replaceChildren();

  if (!state.subject) {
    box.appendChild(el("div", "hint", tr("pickSubject")));
    return;
  }

  const data = (DATA[state.level] && DATA[state.level][state.subject]) || {};

  if (state.section === "week") {
    const wrap = el("div", "week-cols");
    [[tr("weekCur"), (data.week && data.week.current) || []], [tr("weekNext"), (data.week && data.week.next) || []]]
      .forEach(([label, list]) => {
        const col = el("div");
        col.appendChild(el("h3", null, label));
        if (!list.length) col.appendChild(el("div", "empty", tr("noWeek")));
        else list.forEach((it) => col.appendChild(weekItem(it)));
        wrap.appendChild(col);
      });
    box.appendChild(wrap);
    return;
  }

  const list = data[state.section] || [];
  if (!list.length) {
    const map = { lessons: "noLessons", homework: "noHomework", videos: "noVideos" };
    box.appendChild(el("div", "empty", tr(map[state.section])));
    return;
  }

  const wrap = el("div", "doc-list");
  if (state.section === "videos") {
    list.forEach((it) => {
      const d = el("div", "item");
      d.appendChild(el("h3", null, it[state.lang] || it.fr));
      const a = el("a", null, tr("seeVideo"));
      a.href = it.url; a.target = "_blank"; a.rel = "noopener";
      d.appendChild(a);
      wrap.appendChild(d);
    });
  } else {
    list.forEach((doc, idx) => wrap.appendChild(docButton(doc, state.section, idx)));
  }
  box.appendChild(wrap);
}

// ----- Affichage d'une page -----
function lineEl(raw) {
  const line = raw.replace(/\s+$/, "");
  if (!line.trim()) return el("div", "ln-gap");
  let cls = "ln";
  if (/^Page \d/.test(line)) cls = "ln-title";
  else if (/^Préparé par/.test(line)) cls = "ln-sign";
  else if (/^•/.test(line)) cls = "ln-bullet";
  else if (/^(Exercice|Ex\.|Exemple|Remarque)/.test(line)) cls = "ln-ex";
  else if (/^\s{2,}/.test(raw)) cls = /[=⇔⇒<>≤≥∑∪]/.test(line) ? "ln-formula" : "ln-sub";
  else if (/^\d\)/.test(line.trim())) cls = "ln-sub";
  return el("div", cls, line);
}

function blockEl(b) {
  switch (b.t) {
    case "h": return el("h4", "b-h", b.x);
    case "sub": return el("h5", "b-sub", b.x);
    case "p": return el("p", "b-p", b.x);
    case "eq": return el("div", "b-eq", b.x);
    case "note": return el("div", "b-note", b.x);
    case "svg": {
      const d = el("div", "b-svg");
      d.innerHTML = b.x;
      return d;
    }
    case "box": {
      const d = el("div", "b-box");
      d.append(el("div", "b-box-t", b.title || ""), el("div", "b-box-x", b.x));
      return d;
    }
    case "list": {
      const u = el("ul", "b-ul");
      b.items.forEach((i) => u.appendChild(el("li", null, i)));
      return u;
    }
    case "table": {
      const wrap = el("div", "b-tabwrap");
      const t = el("table", "b-tab");
      b.rows.forEach((r, ri) => {
        const row = el("tr");
        r.forEach((c) => row.appendChild(el(b.head && ri === 0 ? "th" : "td", null, c)));
        t.appendChild(row);
      });
      wrap.appendChild(t);
      return wrap;
    }
    case "exo": {
      const d = el("div", "exo");
      const h = el("div", "exo-h");
      const lvlText = { facile: tr("lvFacile"), moyen: tr("lvMoyen"), difficile: tr("lvDifficile") }[b.lvl] || "";
      h.append(el("span", null, b.n), el("span", "badge lv-" + b.lvl, lvlText));
      d.append(h, el("div", "exo-x", b.x));
      return d;
    }
    case "sol": {
      const det = el("details", "sol");
      det.appendChild(el("summary", null, tr("seeSol")));
      const body = el("div", "sol-body");
      if (Array.isArray(b.b)) b.b.forEach((s) => body.appendChild(blockEl(s)));
      else body.textContent = b.x || "";
      det.appendChild(body);
      return det;
    }
    default: return el("p", "b-p", b.x || "");
  }
}

function buildPage(page, idx, total, title) {
  const sheet = el("article", "pdf-page");
  const head = el("div", "pdf-page-head");
  head.append(
    el("span", null, subjLabel(state.subject) + " · " + title),
    el("span", null, tr("pageWord") + " " + (idx + 1) + " " + tr("ofWord") + " " + total)
  );
  const body = el("div", "pdf-page-body");
  if (typeof page === "string") {
    page.split("\n").forEach((line) => body.appendChild(lineEl(line)));
  } else {
    page.forEach((b) => body.appendChild(blockEl(b)));
  }
  sheet.append(head, body, el("div", "pdf-page-foot", tr("authorSig")));
  return sheet;
}

// ----- Visionneuse -----
function openDocModal(doc, kind) {
  currentDoc = doc;
  currentKind = kind;
  const title = doc[state.lang] || doc.fr;
  $("docModalTitle").textContent = title;
  $("docModal").style.setProperty("--acc", SUBJ_COLOR[state.subject] || "#1d3566");

  const viewer = $("docViewer");
  viewer.replaceChildren();
  const pages = doc.pages || [];
  pages.forEach((page, idx) => {
    const sheet = buildPage(page, idx, pages.length, title);
    // Anciennes pages en texte : le corrigé est replié automatiquement
    if (typeof page === "string" && /corrig/i.test(page.split("\n")[0])) {
      const det = el("details", "sol");
      det.appendChild(el("summary", null, tr("seeSol")));
      det.appendChild(sheet);
      viewer.appendChild(det);
    } else {
      viewer.appendChild(sheet);
    }
  });

  $("docOverlay").hidden = false;
  document.body.classList.add("locked");
  viewer.scrollTop = 0;
}

function closeDoc() {
  $("docOverlay").hidden = true;
  document.body.classList.remove("locked");
  currentDoc = null;
}

// ----- Télécharger en PDF -----
function downloadPdf() {
  if (!currentDoc) return;
  if (typeof html2pdf === "undefined") { window.print(); return; }

  // Copie hors écran avec toutes les solutions ouvertes
  const holder = el("div", "pdf-export");
  $("docViewer").querySelectorAll(":scope > *").forEach((n) => {
    const c = n.cloneNode(true);
    c.querySelectorAll("details").forEach((d) => { d.open = true; });
    c.querySelectorAll("summary").forEach((s) => { s.style.display = "none"; });
    holder.appendChild(c);
  });
  document.body.appendChild(holder);

  const base = (currentDoc.fr || "cours").replace(/[^\p{L}\p{N}]+/gu, "_").slice(0, 60) || "cours";
  const done = () => holder.remove();
  html2pdf()
    .set({
      margin: 10,
      filename: base + ".pdf",
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
      pagebreak: { mode: ["css", "legacy"], avoid: [".pdf-page", ".b-box", ".exo", ".b-svg", "table"] },
    })
    .from(holder)
    .save()
    .then(done, done);
}

$("closeDocBtn").onclick = closeDoc;
$("printBtn").onclick = () => window.print();
$("pdfBtn").onclick = downloadPdf;
window.addEventListener("beforeprint", () => document.querySelectorAll("details.sol").forEach((d) => { d.open = true; }));
$("docOverlay").addEventListener("click", (e) => { if (e.target === $("docOverlay")) closeDoc(); });
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (!$("docOverlay").hidden) closeDoc();
  else if (!$("overlay").hidden) closeCodeDialog();
});

// ----- Boutons fixes -----
document.querySelectorAll(".lang button").forEach((b) => { b.onclick = () => applyLang(b.dataset.lang); });
document.querySelectorAll("#sectionTabs .tab").forEach((b) => {
  b.onclick = () => { state.section = b.dataset.k; openPanel(); };
});
$("lockBtn").onclick = () => {
  state.level = null;
  state.subject = null;
  $("panel").hidden = true;
  window.scrollTo({ top: 0, behavior: "smooth" });
};

applyLang("fr");
