// ============================================================
// LEVEL CONFIGURATION — 30 Adventure levels
//
// Grid rule: gridCols × gridRows ≥ phrasesPerBoard × (adjPerPhrase + 1) + powerupCount
// Board.buildFromPhrases auto-expands gridRows if config is too small.
//
// Unlock order: size → color → opinion → age → material → shape → origin → purpose
// Grammar order: opinion → size → age → shape → color → origin → material → purpose
//
// Design philosophy:
//   Early levels: 2-adj pairs — learn the order, not the chain length
//   Mid levels:   3-adj trios — many category combinations
//   Late levels:  occasional 4-adj challenge levels
//   Final boss:   5-adj with all 8 categories
// ============================================================
window.AJ = window.AJ || {};

AJ.LEVELS = [

  // ═══════════════════════════════════════════════════════
  // WORLD 1 — 크기 + 색깔 기초  (Size + Color Foundations)
  // ═══════════════════════════════════════════════════════

  {
    id: 1, name: '크기 + 색깔', world: 1,
    categories: ['size', 'color'],
    newCategory: 'size',
    adjPerPhrase: 2, phrasesPerBoard: 6,
    gridCols: 4, gridRows: 5,   // cap 20, need 18
    timeLimit: 90, powerupCount: 0,
    curatedPhrases: [
      { adjs: [{ word: 'big',   cat: 'size' }, { word: 'red',    cat: 'color' }], nounWord: 'ball'  },
      { adjs: [{ word: 'small', cat: 'size' }, { word: 'blue',   cat: 'color' }], nounWord: 'cat'   },
      { adjs: [{ word: 'tiny',  cat: 'size' }, { word: 'green',  cat: 'color' }], nounWord: 'frog'  },
      { adjs: [{ word: 'huge',  cat: 'size' }, { word: 'yellow', cat: 'color' }], nounWord: 'duck'  },
      { adjs: [{ word: 'long',  cat: 'size' }, { word: 'purple', cat: 'color' }], nounWord: 'snake' },
      { adjs: [{ word: 'tall',  cat: 'size' }, { word: 'white',  cat: 'color' }], nounWord: 'horse' },
    ],
  },

  {
    id: 2, name: '크기 + 색깔 II', world: 1,
    categories: ['size', 'color'],
    newCategory: 'color',
    adjPerPhrase: 2, phrasesPerBoard: 7,
    gridCols: 4, gridRows: 6,   // cap 24, need 22
    timeLimit: 85, powerupCount: 1,
    curatedPhrases: [],
  },

  {
    id: 3, name: '크기 + 색깔 마스터', world: 1,
    categories: ['size', 'color'],
    newCategory: null,
    adjPerPhrase: 2, phrasesPerBoard: 8,
    gridCols: 4, gridRows: 7,   // cap 28, need 26
    timeLimit: 80, powerupCount: 2,
    curatedPhrases: [],
  },

  // ═══════════════════════════════════════════════════════
  // WORLD 2 — 의견 형용사 등장  (Opinion Unlocked)
  // ═══════════════════════════════════════════════════════

  {
    id: 4, name: '의견 + 색깔', world: 2,
    categories: ['opinion', 'color'],
    newCategory: 'opinion',
    adjPerPhrase: 2, phrasesPerBoard: 6,
    gridCols: 4, gridRows: 5,   // cap 20, need 19
    timeLimit: 90, powerupCount: 1,
    curatedPhrases: [
      { adjs: [{ word: 'cute',      cat: 'opinion' }, { word: 'pink',   cat: 'color' }], nounWord: 'rabbit' },
      { adjs: [{ word: 'scary',     cat: 'opinion' }, { word: 'black',  cat: 'color' }], nounWord: 'wolf'   },
      { adjs: [{ word: 'beautiful', cat: 'opinion' }, { word: 'golden', cat: 'color' }], nounWord: 'crown'  },
      { adjs: [{ word: 'funny',     cat: 'opinion' }, { word: 'orange', cat: 'color' }], nounWord: 'fish'   },
      { adjs: [{ word: 'cool',      cat: 'opinion' }, { word: 'blue',   cat: 'color' }], nounWord: 'dragon' },
      { adjs: [{ word: 'lovely',    cat: 'opinion' }, { word: 'white',  cat: 'color' }], nounWord: 'bird'   },
    ],
  },

  {
    id: 5, name: '의견 + 크기', world: 2,
    categories: ['opinion', 'size'],
    newCategory: null,
    adjPerPhrase: 2, phrasesPerBoard: 7,
    gridCols: 4, gridRows: 6,   // cap 24, need 22
    timeLimit: 85, powerupCount: 1,
    curatedPhrases: [],
  },

  {
    id: 6, name: '짝 복습 ①', world: 2,
    categories: ['opinion', 'size', 'color'],
    newCategory: null,
    adjPerPhrase: 2, phrasesPerBoard: 8,
    gridCols: 4, gridRows: 7,   // cap 28, need 26
    timeLimit: 80, powerupCount: 2,
    curatedPhrases: [],
  },

  // ═══════════════════════════════════════════════════════
  // WORLD 3 — 나이 형용사 등장  (Age Unlocked)
  // ═══════════════════════════════════════════════════════

  {
    id: 7, name: '크기 + 나이', world: 3,
    categories: ['size', 'age'],
    newCategory: 'age',
    adjPerPhrase: 2, phrasesPerBoard: 6,
    gridCols: 4, gridRows: 5,   // cap 20, need 19
    timeLimit: 90, powerupCount: 1,
    curatedPhrases: [
      { adjs: [{ word: 'big',   cat: 'size' }, { word: 'old',    cat: 'age' }], nounWord: 'bear'  },
      { adjs: [{ word: 'small', cat: 'size' }, { word: 'new',    cat: 'age' }], nounWord: 'phone' },
      { adjs: [{ word: 'tall',  cat: 'size' }, { word: 'ancient',cat: 'age' }], nounWord: 'tree'  },
      { adjs: [{ word: 'tiny',  cat: 'size' }, { word: 'young',  cat: 'age' }], nounWord: 'bird'  },
      { adjs: [{ word: 'large', cat: 'size' }, { word: 'modern', cat: 'age' }], nounWord: 'car'   },
      { adjs: [{ word: 'huge',  cat: 'size' }, { word: 'old',    cat: 'age' }], nounWord: 'lion'  },
    ],
  },

  {
    id: 8, name: '나이 + 색깔', world: 3,
    categories: ['age', 'color'],
    newCategory: null,
    adjPerPhrase: 2, phrasesPerBoard: 7,
    gridCols: 4, gridRows: 6,   // cap 24, need 22
    timeLimit: 85, powerupCount: 1,
    curatedPhrases: [],
  },

  {
    id: 9, name: '의견 + 나이', world: 3,
    categories: ['opinion', 'age'],
    newCategory: null,
    adjPerPhrase: 2, phrasesPerBoard: 7,
    gridCols: 4, gridRows: 6,   // cap 24, need 23
    timeLimit: 85, powerupCount: 2,
    curatedPhrases: [],
  },

  // ═══════════════════════════════════════════════════════
  // WORLD 4 — 세 카테고리 조합  (Three-Category Trios)
  // ═══════════════════════════════════════════════════════

  {
    id: 10, name: '의견 + 크기 + 색깔', world: 4,
    categories: ['opinion', 'size', 'color'],
    newCategory: null,
    adjPerPhrase: 3, phrasesPerBoard: 6,
    gridCols: 4, gridRows: 7,   // cap 28, need 26
    timeLimit: 100, powerupCount: 2,
    curatedPhrases: [
      { adjs: [{ word: 'cute',      cat: 'opinion' }, { word: 'big',   cat: 'size' }, { word: 'white',  cat: 'color' }], nounWord: 'bear'   },
      { adjs: [{ word: 'scary',     cat: 'opinion' }, { word: 'huge',  cat: 'size' }, { word: 'black',  cat: 'color' }], nounWord: 'wolf'   },
      { adjs: [{ word: 'beautiful', cat: 'opinion' }, { word: 'small', cat: 'size' }, { word: 'pink',   cat: 'color' }], nounWord: 'flower' },
      { adjs: [{ word: 'cool',      cat: 'opinion' }, { word: 'long',  cat: 'size' }, { word: 'blue',   cat: 'color' }], nounWord: 'snake'  },
      { adjs: [{ word: 'funny',     cat: 'opinion' }, { word: 'tiny',  cat: 'size' }, { word: 'green',  cat: 'color' }], nounWord: 'frog'   },
      { adjs: [{ word: 'amazing',   cat: 'opinion' }, { word: 'tall',  cat: 'size' }, { word: 'golden', cat: 'color' }], nounWord: 'crown'  },
    ],
  },

  {
    id: 11, name: '크기 + 나이 + 색깔', world: 4,
    categories: ['size', 'age', 'color'],
    newCategory: null,
    adjPerPhrase: 3, phrasesPerBoard: 6,
    gridCols: 4, gridRows: 7,   // cap 28, need 26
    timeLimit: 100, powerupCount: 2,
    curatedPhrases: [],
  },

  {
    id: 12, name: '짝 & 셋 복습 ②', world: 4,
    categories: ['opinion', 'size', 'age', 'color'],
    newCategory: null,
    adjPerPhrase: 3, phrasesPerBoard: 8,
    gridCols: 5, gridRows: 7,   // cap 35, need 34
    timeLimit: 95, powerupCount: 2,
    curatedPhrases: [],
  },

  // ═══════════════════════════════════════════════════════
  // WORLD 5 — 재료 형용사 등장  (Material Unlocked, 2-adj pairs)
  // ═══════════════════════════════════════════════════════

  {
    id: 13, name: '나이 + 재료', world: 5,
    categories: ['age', 'material'],
    newCategory: 'material',
    adjPerPhrase: 2, phrasesPerBoard: 6,
    gridCols: 4, gridRows: 5,   // cap 20, need 19
    timeLimit: 90, powerupCount: 1,
    curatedPhrases: [
      { adjs: [{ word: 'old',    cat: 'age' }, { word: 'wooden',  cat: 'material' }], nounWord: 'chair' },
      { adjs: [{ word: 'new',    cat: 'age' }, { word: 'metal',   cat: 'material' }], nounWord: 'robot' },
      { adjs: [{ word: 'ancient',cat: 'age' }, { word: 'stone',   cat: 'material' }], nounWord: 'sword' },
      { adjs: [{ word: 'modern', cat: 'age' }, { word: 'glass',   cat: 'material' }], nounWord: 'clock' },
      { adjs: [{ word: 'young',  cat: 'age' }, { word: 'leather', cat: 'material' }], nounWord: 'bag'   },
      { adjs: [{ word: 'old',    cat: 'age' }, { word: 'iron',    cat: 'material' }], nounWord: 'boat'  },
    ],
  },

  {
    id: 14, name: '색깔 + 재료', world: 5,
    categories: ['color', 'material'],
    newCategory: null,
    adjPerPhrase: 2, phrasesPerBoard: 7,
    gridCols: 4, gridRows: 6,   // cap 24, need 22
    timeLimit: 85, powerupCount: 1,
    curatedPhrases: [],
  },

  {
    id: 15, name: '크기 + 재료', world: 5,
    categories: ['size', 'material'],
    newCategory: null,
    adjPerPhrase: 2, phrasesPerBoard: 7,
    gridCols: 4, gridRows: 6,   // cap 24, need 23
    timeLimit: 85, powerupCount: 2,
    curatedPhrases: [],
  },

  // ═══════════════════════════════════════════════════════
  // WORLD 6 — 재료 세 조합  (Material Trios + Review)
  // ═══════════════════════════════════════════════════════

  {
    id: 16, name: '의견 + 나이 + 재료', world: 6,
    categories: ['opinion', 'age', 'material'],
    newCategory: null,
    adjPerPhrase: 3, phrasesPerBoard: 6,
    gridCols: 4, gridRows: 7,   // cap 28, need 26
    timeLimit: 100, powerupCount: 2,
    curatedPhrases: [],
  },

  {
    id: 17, name: '크기 + 색깔 + 재료', world: 6,
    categories: ['size', 'color', 'material'],
    newCategory: null,
    adjPerPhrase: 3, phrasesPerBoard: 7,
    gridCols: 5, gridRows: 7,   // cap 35, need 30
    timeLimit: 100, powerupCount: 2,
    curatedPhrases: [],
  },

  {
    id: 18, name: '재료 종합 복습 ③', world: 6,
    categories: ['opinion', 'size', 'age', 'color', 'material'],
    newCategory: null,
    adjPerPhrase: 3, phrasesPerBoard: 8,
    gridCols: 5, gridRows: 7,   // cap 35, need 35
    timeLimit: 95, powerupCount: 3,
    curatedPhrases: [],
  },

  // ═══════════════════════════════════════════════════════
  // WORLD 7 — 모양 형용사 등장  (Shape Unlocked)
  // ═══════════════════════════════════════════════════════

  {
    id: 19, name: '모양 + 색깔', world: 7,
    categories: ['shape', 'color'],
    newCategory: 'shape',
    adjPerPhrase: 2, phrasesPerBoard: 6,
    gridCols: 4, gridRows: 5,   // cap 20, need 19
    timeLimit: 90, powerupCount: 1,
    curatedPhrases: [
      { adjs: [{ word: 'round',    cat: 'shape' }, { word: 'red',    cat: 'color' }], nounWord: 'ball'  },
      { adjs: [{ word: 'square',   cat: 'shape' }, { word: 'gray',   cat: 'color' }], nounWord: 'box'   },
      { adjs: [{ word: 'flat',     cat: 'shape' }, { word: 'white',  cat: 'color' }], nounWord: 'cloud' },
      { adjs: [{ word: 'oval',     cat: 'shape' }, { word: 'pink',   cat: 'color' }], nounWord: 'flower'},
      { adjs: [{ word: 'pointed',  cat: 'shape' }, { word: 'black',  cat: 'color' }], nounWord: 'hat'   },
      { adjs: [{ word: 'straight', cat: 'shape' }, { word: 'silver', cat: 'color' }], nounWord: 'sword' },
    ],
  },

  {
    id: 20, name: '크기 + 모양', world: 7,
    categories: ['size', 'shape'],
    newCategory: null,
    adjPerPhrase: 2, phrasesPerBoard: 7,
    gridCols: 4, gridRows: 6,   // cap 24, need 22
    timeLimit: 85, powerupCount: 1,
    curatedPhrases: [],
  },

  {
    id: 21, name: '나이 + 모양 + 색깔', world: 7,
    categories: ['age', 'shape', 'color'],
    newCategory: null,
    adjPerPhrase: 3, phrasesPerBoard: 6,
    gridCols: 4, gridRows: 7,   // cap 28, need 26
    timeLimit: 100, powerupCount: 2,
    curatedPhrases: [],
  },

  {
    id: 22, name: '의견 + 크기 + 모양', world: 7,
    categories: ['opinion', 'size', 'shape'],
    newCategory: null,
    adjPerPhrase: 3, phrasesPerBoard: 7,
    gridCols: 5, gridRows: 7,   // cap 35, need 30
    timeLimit: 100, powerupCount: 2,
    curatedPhrases: [],
  },

  // ═══════════════════════════════════════════════════════
  // WORLD 8 — 4형용사 도전!  (First 4-Adj Challenge)
  // ═══════════════════════════════════════════════════════

  {
    id: 23, name: '4형용사 도전 ①', world: 8,
    categories: ['opinion', 'size', 'shape', 'color'],
    newCategory: null,
    adjPerPhrase: 4, phrasesPerBoard: 6,
    gridCols: 5, gridRows: 7,   // cap 35, need 32
    timeLimit: 120, powerupCount: 2,
    curatedPhrases: [],
  },

  // ═══════════════════════════════════════════════════════
  // WORLD 9 — 출신 형용사 등장  (Origin Unlocked)
  // ═══════════════════════════════════════════════════════

  {
    id: 24, name: '출신 + 재료', world: 9,
    categories: ['origin', 'material'],
    newCategory: 'origin',
    adjPerPhrase: 2, phrasesPerBoard: 6,
    gridCols: 4, gridRows: 5,   // cap 20, need 19
    timeLimit: 90, powerupCount: 1,
    curatedPhrases: [
      { adjs: [{ word: 'French',   cat: 'origin' }, { word: 'leather', cat: 'material' }], nounWord: 'bag'   },
      { adjs: [{ word: 'Italian',  cat: 'origin' }, { word: 'silk',    cat: 'material' }], nounWord: 'shoe'  },
      { adjs: [{ word: 'Japanese', cat: 'origin' }, { word: 'wooden',  cat: 'material' }], nounWord: 'box'   },
      { adjs: [{ word: 'Chinese',  cat: 'origin' }, { word: 'iron',    cat: 'material' }], nounWord: 'sword' },
      { adjs: [{ word: 'German',   cat: 'origin' }, { word: 'glass',   cat: 'material' }], nounWord: 'clock' },
      { adjs: [{ word: 'Korean',   cat: 'origin' }, { word: 'cotton',  cat: 'material' }], nounWord: 'hat'   },
    ],
  },

  {
    id: 25, name: '나이 + 출신', world: 9,
    categories: ['age', 'origin'],
    newCategory: null,
    adjPerPhrase: 2, phrasesPerBoard: 7,
    gridCols: 4, gridRows: 6,   // cap 24, need 22
    timeLimit: 85, powerupCount: 1,
    curatedPhrases: [],
  },

  {
    id: 26, name: '색깔 + 출신 + 재료', world: 9,
    categories: ['color', 'origin', 'material'],
    newCategory: null,
    adjPerPhrase: 3, phrasesPerBoard: 6,
    gridCols: 4, gridRows: 7,   // cap 28, need 26
    timeLimit: 105, powerupCount: 2,
    curatedPhrases: [],
  },

  // ═══════════════════════════════════════════════════════
  // WORLD 10 — 출신 4형용사  (Origin Challenge)
  // ═══════════════════════════════════════════════════════

  {
    id: 27, name: '4형용사 도전 ②', world: 10,
    categories: ['opinion', 'age', 'origin', 'material'],
    newCategory: null,
    adjPerPhrase: 4, phrasesPerBoard: 6,
    gridCols: 5, gridRows: 7,   // cap 35, need 32
    timeLimit: 120, powerupCount: 2,
    curatedPhrases: [],
  },

  // ═══════════════════════════════════════════════════════
  // WORLD 11 — 용도 형용사 등장  (Purpose Unlocked)
  // ═══════════════════════════════════════════════════════

  {
    id: 28, name: '재료 + 용도', world: 11,
    categories: ['material', 'purpose'],
    newCategory: 'purpose',
    adjPerPhrase: 2, phrasesPerBoard: 6,
    gridCols: 4, gridRows: 5,   // cap 20, need 19
    timeLimit: 90, powerupCount: 1,
    curatedPhrases: [
      { adjs: [{ word: 'rubber',  cat: 'material' }, { word: 'running',  cat: 'purpose' }], nounWord: 'shoe'  },
      { adjs: [{ word: 'metal',   cat: 'material' }, { word: 'cooking',  cat: 'purpose' }], nounWord: 'cup'   },
      { adjs: [{ word: 'leather', cat: 'material' }, { word: 'camping',  cat: 'purpose' }], nounWord: 'bag'   },
      { adjs: [{ word: 'wooden',  cat: 'material' }, { word: 'fishing',  cat: 'purpose' }], nounWord: 'boat'  },
      { adjs: [{ word: 'iron',    cat: 'material' }, { word: 'racing',   cat: 'purpose' }], nounWord: 'car'   },
      { adjs: [{ word: 'plastic', cat: 'material' }, { word: 'swimming', cat: 'purpose' }], nounWord: 'box'   },
    ],
  },

  {
    id: 29, name: '출신 + 재료 + 용도', world: 11,
    categories: ['origin', 'material', 'purpose'],
    newCategory: null,
    adjPerPhrase: 3, phrasesPerBoard: 7,
    gridCols: 5, gridRows: 7,   // cap 35, need 30
    timeLimit: 105, powerupCount: 2,
    curatedPhrases: [],
  },

  // ═══════════════════════════════════════════════════════
  // WORLD 12 — 최종 보스!  (Final Boss — all 8 categories)
  // ═══════════════════════════════════════════════════════

  {
    id: 30, name: '최종 보스!', world: 12,
    categories: ['opinion', 'size', 'age', 'shape', 'color', 'origin', 'material', 'purpose'],
    newCategory: null,
    adjPerPhrase: 5, phrasesPerBoard: 6,
    gridCols: 5, gridRows: 8,   // cap 40, need 38
    timeLimit: 150, powerupCount: 2,
    curatedPhrases: [],
  },

];

// ─── Endless mode config ─────────────────────────────────
AJ.ENDLESS_CONFIG = {
  startCategories:        ['size', 'color'],
  categoriesUnlockEvery:  3,
  startAdjPerPhrase:      2,
  maxAdjPerPhrase:        5,
  startPhrasesPerBoard:   6,
  maxPhrasesPerBoard:     10,
  startTimeLimit:         90,
  minTimeLimit:           60,
  timeLimitDecreaseEvery: 5,
  timeLimitDecreaseBy:    5,
  gridColsMax:            5,
  gridRowsMax:            8,
};

// ─── Practice configs ────────────────────────────────────
AJ.PRACTICE_CONFIGS = [
  { label: 'Size + Color',            categories: ['size', 'color'],                        adjPerPhrase: 2 },
  { label: 'Opinion + Color',         categories: ['opinion', 'color'],                     adjPerPhrase: 2 },
  { label: 'Opinion + Size',          categories: ['opinion', 'size'],                      adjPerPhrase: 2 },
  { label: 'Age + Color',             categories: ['age', 'color'],                         adjPerPhrase: 2 },
  { label: 'Shape + Color',           categories: ['shape', 'color'],                       adjPerPhrase: 2 },
  { label: 'Opinion + Size + Color',  categories: ['opinion', 'size', 'color'],             adjPerPhrase: 3 },
  { label: 'Size + Age + Color',      categories: ['size', 'age', 'color'],                 adjPerPhrase: 3 },
  { label: 'All Categories',          categories: AJ.GRAMMAR_ORDER,                         adjPerPhrase: 4 },
];
