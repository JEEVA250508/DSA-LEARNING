import {
  CharacterId,
  LessonCharacterTheme,
  NarutoBadgeMeta,
} from '../types/dsa';

export const STREAK_MILESTONES = [3, 7, 14, 30, 60, 100] as const;

export const MAIN_SITE_HERO_ART =
  '/src/assets/images/naruto_chakra_hero_1796019107108.jpg';
export const HIDDEN_LEAF_VILLAGE_ART =
  '/src/assets/images/hidden_leaf_backdrop_1796018132992.jpg';

export const NARUTO_BADGES: NarutoBadgeMeta[] = [
  {
    id: 'naruto-uzumaki',
    name: 'Naruto Uzumaki',
    title: 'Nine-Tails Jinchuriki · Rasengan Spirit',
    rarity: 'Epic',
    primaryColor: '#f97316',
    secondaryColor: '#38bdf8',
    unlockTopicId: 'dsa-fundamentals',
    unlockCondition: 'Complete Lesson 01: DSA Fundamentals',
  },
  {
    id: 'sasuke-uchiha',
    name: 'Sasuke Uchiha',
    title: 'Avenger of the Sharingan',
    rarity: 'Epic',
    primaryColor: '#a855f7',
    secondaryColor: '#ef4444',
    unlockTopicId: 'arrays',
    unlockCondition: 'Complete Lesson 02: Arrays',
  },
  {
    id: 'sakura-haruno',
    name: 'Sakura Haruno',
    title: 'Hundred Healings · Cherry Blossom',
    rarity: 'Rare',
    primaryColor: '#ec4899',
    secondaryColor: '#fbcfe8',
    unlockTopicId: 'strings',
    unlockCondition: 'Complete Lesson 03: Strings',
  },
  {
    id: 'kakashi-hatake',
    name: 'Kakashi Hatake',
    title: 'Copy Ninja · Lightning Blade',
    rarity: 'Epic',
    primaryColor: '#38bdf8',
    secondaryColor: '#94a3b8',
    unlockTopicId: 'linear-search',
    unlockCondition: 'Complete Lesson 04: Linear Search',
  },
  {
    id: 'itachi-uchiha',
    name: 'Itachi Uchiha',
    title: 'Master of Mangekyo Illusion',
    rarity: 'Legendary',
    primaryColor: '#ef4444',
    secondaryColor: '#18181b',
    unlockTopicId: 'binary-search',
    unlockCondition: 'Complete Lesson 05: Binary Search',
  },
  {
    id: 'rock-lee',
    name: 'Rock Lee',
    title: 'Handsome Devil · Eight Inner Gates',
    rarity: 'Rare',
    primaryColor: '#22c55e',
    secondaryColor: '#bef264',
    unlockTopicId: 'bubble-sort',
    unlockCondition: 'Complete Lesson 06: Bubble Sort',
  },
  {
    id: 'gaara',
    name: 'Gaara',
    title: 'Kazekage of the Desert Sand',
    rarity: 'Rare',
    primaryColor: '#eab308',
    secondaryColor: '#b91c1c',
    unlockTopicId: 'selection-sort',
    unlockCondition: 'Complete Lesson 07: Selection Sort',
  },
  {
    id: 'shikamaru-nara',
    name: 'Shikamaru Nara',
    title: '200 IQ Shadow Tactician',
    rarity: 'Rare',
    primaryColor: '#6366f1',
    secondaryColor: '#a1a1aa',
    unlockTopicId: 'insertion-sort',
    unlockCondition: 'Complete Lesson 08: Insertion Sort',
  },
  {
    id: 'hinata-hyuga',
    name: 'Hinata Hyuga',
    title: 'Byakugan Princess · Twin Lion Fists',
    rarity: 'Rare',
    primaryColor: '#c084fc',
    secondaryColor: '#e0e7ff',
    unlockTopicId: 'basic-time-complexity',
    unlockCondition: 'Complete Lesson 09: Basic Time Complexity',
  },
  {
    id: 'minato-namikaze',
    name: 'Minato Namikaze',
    title: 'Yellow Flash of the Leaf',
    rarity: 'Legendary',
    primaryColor: '#facc15',
    secondaryColor: '#38bdf8',
    unlockTopicId: 'basic-space-complexity',
    unlockCondition: 'Complete Lesson 10: Basic Space Complexity',
  },
  {
    id: 'jiraiya',
    name: 'Jiraiya',
    title: 'Toad Sage of Mount Myoboku',
    rarity: 'Epic',
    primaryColor: '#ef4444',
    secondaryColor: '#f97316',
    unlockTopicId: 'recursion',
    unlockCondition: 'Complete Intermediate Lesson: Recursion',
  },
  {
    id: 'tsunade',
    name: 'Tsunade',
    title: 'Fifth Hokage · Slug Sannin',
    rarity: 'Epic',
    primaryColor: '#10b981',
    secondaryColor: '#facc15',
    unlockTopicId: 'backtracking',
    unlockCondition: 'Complete Intermediate Lesson: Backtracking',
  },
  {
    id: 'neji-hyuga',
    name: 'Neji Hyuga',
    title: 'Prodigy of Eight Trigrams',
    rarity: 'Rare',
    primaryColor: '#a78bfa',
    secondaryColor: '#38bdf8',
    unlockTopicId: 'two-pointers',
    unlockCondition: 'Complete Intermediate Lesson: Two Pointers',
  },
  {
    id: 'might-guy',
    name: 'Might Guy',
    title: 'Blue Beast · Night Guy',
    rarity: 'Legendary',
    primaryColor: '#16a34a',
    secondaryColor: '#ef4444',
    unlockTopicId: 'sliding-window',
    unlockCondition: 'Complete Intermediate Lesson: Sliding Window',
  },
  {
    id: 'killer-bee',
    name: 'Killer Bee',
    title: 'Eight-Tails Perfect Jinchuriki',
    rarity: 'Epic',
    primaryColor: '#f59e0b',
    secondaryColor: '#a855f7',
    unlockTopicId: 'hashing',
    unlockCondition: 'Complete Intermediate Lesson: Hashing',
  },
  {
    id: 'hashirama-senju',
    name: 'Hashirama Senju',
    title: 'First Hokage · Wood Release',
    rarity: 'Legendary',
    primaryColor: '#22c55e',
    secondaryColor: '#eab308',
    unlockTopicId: 'trees',
    unlockCondition: 'Complete Advanced Lesson: Trees',
  },
  {
    id: 'pain',
    name: 'Pain',
    title: 'Six Paths of the Rinnegan',
    rarity: 'Legendary',
    primaryColor: '#c084fc',
    secondaryColor: '#f97316',
    unlockTopicId: 'graphs',
    unlockCondition: 'Complete Advanced Lesson: Graphs',
  },
  {
    id: 'madara-uchiha',
    name: 'Madara Uchiha',
    title: 'Ghost of the Uchiha · Eternal Mangekyo',
    rarity: 'Mythic',
    primaryColor: '#dc2626',
    secondaryColor: '#6366f1',
    unlockTopicId: 'dynamic-programming',
    unlockCondition: 'Complete Advanced Lesson: Dynamic Programming',
  },
  {
    id: 'obito-uchiha',
    name: 'Obito Uchiha',
    title: 'Master of Kamui Space-Time',
    rarity: 'Mythic',
    primaryColor: '#f97316',
    secondaryColor: '#a855f7',
    unlockTopicId: 'bitmask-dp',
    unlockCondition: 'Complete Expert Lesson: Bitmask DP',
  },
  {
    id: 'kurama',
    name: 'Kurama',
    title: 'Nine-Tails Chakra Avatar',
    rarity: 'Mythic',
    primaryColor: '#f97316',
    secondaryColor: '#ef4444',
    unlockTopicId: 'interview-preparation',
    unlockCondition: 'Complete Expert Lesson: Interview Preparation',
  },
];

export function getBadgeById(badgeId: string): NarutoBadgeMeta | undefined {
  return NARUTO_BADGES.find((b) => b.id === badgeId);
}

export function getBadgeForLesson(topicId: string): NarutoBadgeMeta | undefined {
  return NARUTO_BADGES.find((b) => b.unlockTopicId === topicId);
}

export const MAIN_CURSOR_CONFIG = {
  name: 'Six Paths',
  symbol: '/images/naruto-symbols/six-paths.svg',
  glowPrimary: '#a855f7',
  glowSecondary: '#f97316',
  size: 38,
} as const;

export const CHARACTER_THEMES: Record<CharacterId, LessonCharacterTheme> = {
  'naruto-uzumaki': {
    characterId: 'naruto-uzumaki',
    characterName: 'Naruto',
    characterTitle: 'Seventh Hokage · Konoha Spirit',
    chakraLabel: 'Konoha spiral leaf',
    primaryColor: '#f97316',
    secondaryColor: '#fbbf24',
    accentText: '#fdba74',
    buttonText: '#ffffff',
    surfaceTint: 'rgba(249, 115, 22, 0.14)',
    borderTint: 'rgba(251, 146, 60, 0.45)',
    ringColor: 'rgba(255, 120, 0, 0.92)',
    glowRgba: 'rgba(255, 120, 0, 0.72)',
    motif: 'rasengan',
    backgroundImage: '/images/naruto-backgrounds/naruto.jpg',
    backdropFallbackImage: HIDDEN_LEAF_VILLAGE_ART,
    hasDedicatedArt: true,
    cursorFaceId: 'naruto-uzumaki',
    cursorSymbol: '/images/naruto-symbols/konoha.svg',
    cursorGlow: '#ff7800',
    ambientGradient:
      'radial-gradient(circle at 78% 35%, rgba(255, 120, 0, 0.2), transparent 68%)',
  },
  'sasuke-uchiha': {
    characterId: 'sasuke-uchiha',
    characterName: 'Sasuke',
    characterTitle: 'Shadow Hokage · Uchiha Sharingan',
    chakraLabel: 'Sharingan',
    primaryColor: '#7c3aed',
    secondaryColor: '#3b82f6',
    accentText: '#c4b5fd',
    buttonText: '#ffffff',
    surfaceTint: 'rgba(124, 58, 237, 0.16)',
    borderTint: 'rgba(139, 92, 246, 0.48)',
    ringColor: 'rgba(168, 85, 247, 0.92)',
    glowRgba: 'rgba(168, 85, 247, 0.75)',
    motif: 'sharingan',
    backgroundImage: '/images/naruto-backgrounds/sasuke.jpg',
    backdropFallbackImage: HIDDEN_LEAF_VILLAGE_ART,
    hasDedicatedArt: true,
    cursorFaceId: 'sasuke-uchiha',
    cursorSymbol: '/images/naruto-symbols/sharingan.svg',
    cursorGlow: '#a855f7',
    ambientGradient:
      'radial-gradient(circle at 78% 35%, rgba(124, 58, 237, 0.2), rgba(37, 99, 235, 0.1) 48%, transparent 72%)',
  },
  'kakashi-hatake': {
    characterId: 'kakashi-hatake',
    characterName: 'Kakashi',
    characterTitle: 'Copy Ninja · Lightning Blade',
    chakraLabel: 'Chidori lightning',
    primaryColor: '#0284c7',
    secondaryColor: '#cbd5e1',
    accentText: '#7dd3fc',
    buttonText: '#ffffff',
    surfaceTint: 'rgba(14, 165, 233, 0.15)',
    borderTint: 'rgba(56, 189, 248, 0.48)',
    ringColor: 'rgba(56, 189, 248, 0.92)',
    glowRgba: 'rgba(56, 189, 248, 0.78)',
    motif: 'chidori',
    backgroundImage: '/images/naruto-backgrounds/kakashi.jpg',
    backdropFallbackImage: HIDDEN_LEAF_VILLAGE_ART,
    hasDedicatedArt: true,
    cursorFaceId: 'kakashi-hatake',
    cursorSymbol: '/images/naruto-symbols/chidori.svg',
    cursorGlow: '#38bdf8',
    ambientGradient:
      'radial-gradient(circle at 78% 35%, rgba(56, 189, 248, 0.2), transparent 68%)',
  },
  'sakura-haruno': {
    characterId: 'sakura-haruno',
    characterName: 'Sakura',
    characterTitle: 'Hundred Healings Kunoichi',
    chakraLabel: 'Chakra diamond',
    primaryColor: '#db2777',
    secondaryColor: '#f9a8d4',
    accentText: '#f9a8d4',
    buttonText: '#ffffff',
    surfaceTint: 'rgba(236, 72, 153, 0.15)',
    borderTint: 'rgba(244, 114, 182, 0.48)',
    ringColor: 'rgba(244, 114, 182, 0.92)',
    glowRgba: 'rgba(244, 114, 182, 0.75)',
    motif: 'sakura',
    backgroundImage: '/images/naruto-backgrounds/sakura.jpg',
    backdropFallbackImage: HIDDEN_LEAF_VILLAGE_ART,
    hasDedicatedArt: true,
    cursorFaceId: 'sakura-haruno',
    cursorSymbol: '/images/naruto-symbols/chakra-diamond.svg',
    cursorGlow: '#f472b6',
    ambientGradient:
      'radial-gradient(circle at 78% 35%, rgba(244, 114, 182, 0.2), transparent 68%)',
  },
  'shikamaru-nara': {
    characterId: 'shikamaru-nara',
    characterName: 'Shikamaru',
    characterTitle: 'Nara Clan Tactician',
    chakraLabel: 'Shadow possession',
    primaryColor: '#15803d',
    secondaryColor: '#4ade80',
    accentText: '#86efac',
    buttonText: '#ffffff',
    surfaceTint: 'rgba(22, 163, 74, 0.15)',
    borderTint: 'rgba(34, 197, 94, 0.45)',
    ringColor: 'rgba(22, 163, 74, 0.92)',
    glowRgba: 'rgba(22, 163, 74, 0.75)',
    motif: 'shadow',
    backgroundImage: '/images/naruto-backgrounds/shikamaru.jpg',
    backdropFallbackImage: HIDDEN_LEAF_VILLAGE_ART,
    hasDedicatedArt: true,
    cursorFaceId: 'shikamaru-nara',
    cursorSymbol: '/images/naruto-symbols/shadow-possession.svg',
    cursorGlow: '#16a34a',
    ambientGradient:
      'radial-gradient(circle at 78% 35%, rgba(22, 163, 74, 0.2), transparent 68%)',
  },
  'itachi-uchiha': {
    characterId: 'itachi-uchiha',
    characterName: 'Itachi',
    characterTitle: 'Mangekyo Prodigy · Crimson Moon',
    chakraLabel: 'Mangekyo Sharingan',
    primaryColor: '#b91c1c',
    secondaryColor: '#ef4444',
    accentText: '#fca5a5',
    buttonText: '#ffffff',
    surfaceTint: 'rgba(185, 28, 28, 0.16)',
    borderTint: 'rgba(220, 38, 38, 0.48)',
    ringColor: 'rgba(220, 38, 38, 0.95)',
    glowRgba: 'rgba(220, 38, 38, 0.78)',
    motif: 'mangekyo',
    backgroundImage: '/images/naruto-backgrounds/itachi.jpg',
    backdropFallbackImage: HIDDEN_LEAF_VILLAGE_ART,
    hasDedicatedArt: true,
    cursorFaceId: 'itachi-uchiha',
    cursorSymbol: '/images/naruto-symbols/mangekyo.svg',
    cursorGlow: '#dc2626',
    ambientGradient:
      'radial-gradient(circle at 78% 35%, rgba(185, 28, 28, 0.22), transparent 68%)',
  },
  'rock-lee': {
    characterId: 'rock-lee',
    characterName: 'Rock Lee',
    characterTitle: 'Master of Taijutsu · Eight Gates',
    chakraLabel: 'Green energy',
    primaryColor: '#16a34a',
    secondaryColor: '#a3e635',
    accentText: '#86efac',
    buttonText: '#ffffff',
    surfaceTint: 'rgba(34, 197, 94, 0.15)',
    borderTint: 'rgba(74, 222, 128, 0.46)',
    ringColor: 'rgba(34, 197, 94, 0.92)',
    glowRgba: 'rgba(34, 197, 94, 0.78)',
    motif: 'gates',
    backgroundImage: '/images/naruto-backgrounds/rock-lee.jpg',
    backdropFallbackImage: HIDDEN_LEAF_VILLAGE_ART,
    hasDedicatedArt: true,
    cursorFaceId: 'rock-lee',
    cursorSymbol: '/images/naruto-symbols/green-energy.svg',
    cursorGlow: '#22c55e',
    ambientGradient:
      'radial-gradient(circle at 78% 35%, rgba(34, 197, 94, 0.2), transparent 68%)',
  },
  gaara: {
    characterId: 'gaara',
    characterName: 'Gaara',
    characterTitle: 'Fifth Kazekage · Sand Defense',
    chakraLabel: 'Sand gourd symbol',
    primaryColor: '#b45309',
    secondaryColor: '#fbbf24',
    accentText: '#fde68a',
    buttonText: '#ffffff',
    surfaceTint: 'rgba(217, 119, 6, 0.16)',
    borderTint: 'rgba(234, 179, 8, 0.46)',
    ringColor: 'rgba(234, 179, 8, 0.92)',
    glowRgba: 'rgba(234, 179, 8, 0.75)',
    motif: 'sand',
    backgroundImage: '/images/naruto-backgrounds/gaara.jpg',
    backdropFallbackImage: HIDDEN_LEAF_VILLAGE_ART,
    hasDedicatedArt: true,
    cursorFaceId: 'gaara',
    cursorSymbol: '/images/naruto-symbols/sand-gourd.svg',
    cursorGlow: '#eab308',
    ambientGradient:
      'radial-gradient(circle at 78% 35%, rgba(217, 119, 6, 0.2), transparent 68%)',
  },
  jiraiya: {
    characterId: 'jiraiya',
    characterName: 'Jiraiya',
    characterTitle: 'Toad Sage of Mount Myoboku',
    chakraLabel: 'Toad symbol',
    primaryColor: '#ea580c',
    secondaryColor: '#fb7185',
    accentText: '#fdba74',
    buttonText: '#ffffff',
    surfaceTint: 'rgba(234, 88, 12, 0.16)',
    borderTint: 'rgba(249, 115, 22, 0.46)',
    ringColor: 'rgba(249, 115, 22, 0.92)',
    glowRgba: 'rgba(249, 115, 22, 0.75)',
    motif: 'sage',
    backgroundImage: '/images/naruto-backgrounds/jiraiya.jpg',
    backdropFallbackImage: HIDDEN_LEAF_VILLAGE_ART,
    hasDedicatedArt: true,
    cursorFaceId: 'jiraiya',
    cursorSymbol: '/images/naruto-symbols/toad-symbol.svg',
    cursorGlow: '#f97316',
    ambientGradient:
      'radial-gradient(circle at 78% 35%, rgba(234, 88, 12, 0.2), transparent 68%)',
  },
  'hinata-hyuga': {
    characterId: 'hinata-hyuga',
    characterName: 'Hinata',
    characterTitle: 'Byakugan Princess · Twin Lion Fists',
    chakraLabel: 'Byakugan',
    primaryColor: '#8b5cf6',
    secondaryColor: '#93c5fd',
    accentText: '#ddd6fe',
    buttonText: '#ffffff',
    surfaceTint: 'rgba(167, 139, 250, 0.16)',
    borderTint: 'rgba(192, 132, 252, 0.48)',
    ringColor: 'rgba(192, 132, 252, 0.92)',
    glowRgba: 'rgba(192, 132, 252, 0.75)',
    motif: 'byakugan',
    backgroundImage: '/images/naruto-backgrounds/hinata.jpg',
    backdropFallbackImage: HIDDEN_LEAF_VILLAGE_ART,
    hasDedicatedArt: true,
    cursorFaceId: 'hinata-hyuga',
    cursorSymbol: '/images/naruto-symbols/byakugan.svg',
    cursorGlow: '#c084fc',
    ambientGradient:
      'radial-gradient(circle at 78% 35%, rgba(167, 139, 250, 0.2), rgba(147, 197, 253, 0.1) 50%, transparent 72%)',
  },
  'madara-uchiha': {
    characterId: 'madara-uchiha',
    characterName: 'Madara',
    characterTitle: 'Ghost of the Uchiha · Rinnegan',
    chakraLabel: 'Rinnegan',
    primaryColor: '#7e22ce',
    secondaryColor: '#c084fc',
    accentText: '#d8b4fe',
    buttonText: '#ffffff',
    surfaceTint: 'rgba(126, 34, 206, 0.18)',
    borderTint: 'rgba(147, 51, 234, 0.5)',
    ringColor: 'rgba(147, 51, 234, 0.95)',
    glowRgba: 'rgba(147, 51, 234, 0.78)',
    motif: 'rinnegan',
    backgroundImage: '/images/naruto-backgrounds/madara.jpg',
    backdropFallbackImage: HIDDEN_LEAF_VILLAGE_ART,
    hasDedicatedArt: true,
    cursorFaceId: 'madara-uchiha',
    cursorSymbol: '/images/naruto-symbols/rinnegan-madara.svg',
    cursorGlow: '#9333ea',
    ambientGradient:
      'radial-gradient(circle at 78% 35%, rgba(126, 34, 206, 0.22), transparent 68%)',
  },
  'minato-namikaze': {
    characterId: 'minato-namikaze',
    characterName: 'Minato',
    characterTitle: 'Fourth Hokage · Yellow Flash',
    chakraLabel: 'Flying Raijin',
    primaryColor: '#ca8a04',
    secondaryColor: '#fde047',
    accentText: '#fef08a',
    buttonText: '#ffffff',
    surfaceTint: 'rgba(234, 179, 8, 0.15)',
    borderTint: 'rgba(250, 204, 21, 0.48)',
    ringColor: 'rgba(250, 204, 21, 0.92)',
    glowRgba: 'rgba(250, 204, 21, 0.78)',
    motif: 'raijin',
    backgroundImage: '/images/naruto-backgrounds/minato.jpg',
    backdropFallbackImage: HIDDEN_LEAF_VILLAGE_ART,
    hasDedicatedArt: true,
    cursorFaceId: 'minato-namikaze',
    cursorSymbol: '/images/naruto-symbols/flying-raijin.svg',
    cursorGlow: '#facc15',
    ambientGradient:
      'radial-gradient(circle at 78% 35%, rgba(250, 204, 21, 0.2), transparent 68%)',
  },
  'hashirama-senju': {
    characterId: 'hashirama-senju',
    characterName: 'Hashirama',
    characterTitle: 'First Hokage · Wood Release Sage',
    chakraLabel: 'Wood Style symbol',
    primaryColor: '#15803d',
    secondaryColor: '#4ade80',
    accentText: '#86efac',
    buttonText: '#ffffff',
    surfaceTint: 'rgba(21, 128, 61, 0.16)',
    borderTint: 'rgba(34, 197, 94, 0.46)',
    ringColor: 'rgba(21, 128, 61, 0.92)',
    glowRgba: 'rgba(22, 163, 74, 0.75)',
    motif: 'sage',
    backgroundImage: '/images/naruto-backgrounds/hashirama.jpg',
    backdropFallbackImage: HIDDEN_LEAF_VILLAGE_ART,
    hasDedicatedArt: true,
    cursorFaceId: 'hashirama-senju',
    cursorSymbol: '/images/naruto-symbols/wood-style.svg',
    cursorGlow: '#16a34a',
    ambientGradient:
      'radial-gradient(circle at 78% 35%, rgba(21, 128, 61, 0.2), transparent 68%)',
  },
  pain: {
    characterId: 'pain',
    characterName: 'Pain',
    characterTitle: 'Six Paths of the Rinnegan',
    chakraLabel: 'Rinnegan',
    primaryColor: '#dc2626',
    secondaryColor: '#c084fc',
    accentText: '#fca5a5',
    buttonText: '#ffffff',
    surfaceTint: 'rgba(220, 38, 38, 0.15)',
    borderTint: 'rgba(220, 38, 38, 0.48)',
    ringColor: 'rgba(220, 38, 38, 0.94)',
    glowRgba: 'rgba(220, 38, 38, 0.78)',
    motif: 'rinnegan',
    backgroundImage: '/images/naruto-backgrounds/pain.jpg',
    backdropFallbackImage: HIDDEN_LEAF_VILLAGE_ART,
    hasDedicatedArt: true,
    cursorFaceId: 'pain',
    cursorSymbol: '/images/naruto-symbols/rinnegan-pain.svg',
    cursorGlow: '#dc2626',
    ambientGradient:
      'radial-gradient(circle at 78% 35%, rgba(220, 38, 38, 0.2), transparent 68%)',
  },
  kurama: {
    characterId: 'kurama',
    characterName: 'Kurama',
    characterTitle: 'Nine-Tails Chakra Spirit',
    chakraLabel: 'Nine-Tails chakra',
    primaryColor: '#ea580c',
    secondaryColor: '#f59e0b',
    accentText: '#fdba74',
    buttonText: '#ffffff',
    surfaceTint: 'rgba(255, 107, 0, 0.16)',
    borderTint: 'rgba(255, 107, 0, 0.48)',
    ringColor: 'rgba(255, 107, 0, 0.95)',
    glowRgba: 'rgba(255, 107, 0, 0.8)',
    motif: 'rasengan',
    backgroundImage: '/images/naruto-backgrounds/kurama.jpg',
    backdropFallbackImage: HIDDEN_LEAF_VILLAGE_ART,
    hasDedicatedArt: true,
    cursorFaceId: 'kurama',
    cursorSymbol: '/images/naruto-symbols/nine-tails.svg',
    cursorGlow: '#ff6b00',
    ambientGradient:
      'radial-gradient(circle at 78% 35%, rgba(255, 107, 0, 0.22), transparent 68%)',
  },
  tsunade: {
    characterId: 'tsunade',
    characterName: 'Sakura',
    characterTitle: 'Hundred Healings · Byakugo',
    chakraLabel: 'Chakra diamond',
    primaryColor: '#db2777',
    secondaryColor: '#f9a8d4',
    accentText: '#f9a8d4',
    buttonText: '#ffffff',
    surfaceTint: 'rgba(236, 72, 153, 0.15)',
    borderTint: 'rgba(244, 114, 182, 0.48)',
    ringColor: 'rgba(244, 114, 182, 0.92)',
    glowRgba: 'rgba(244, 114, 182, 0.75)',
    motif: 'sakura',
    backgroundImage: '/images/naruto-backgrounds/sakura.jpg',
    backdropFallbackImage: HIDDEN_LEAF_VILLAGE_ART,
    hasDedicatedArt: true,
    cursorFaceId: 'tsunade',
    cursorSymbol: '/images/naruto-symbols/chakra-diamond.svg',
    cursorGlow: '#f472b6',
    ambientGradient:
      'radial-gradient(circle at 78% 35%, rgba(244, 114, 182, 0.2), transparent 68%)',
  },
  'neji-hyuga': {
    characterId: 'neji-hyuga',
    characterName: 'Hinata',
    characterTitle: 'Byakugan Gentle Fist',
    chakraLabel: 'Byakugan',
    primaryColor: '#8b5cf6',
    secondaryColor: '#93c5fd',
    accentText: '#ddd6fe',
    buttonText: '#ffffff',
    surfaceTint: 'rgba(167, 139, 250, 0.16)',
    borderTint: 'rgba(192, 132, 252, 0.48)',
    ringColor: 'rgba(192, 132, 252, 0.92)',
    glowRgba: 'rgba(192, 132, 252, 0.75)',
    motif: 'byakugan',
    backgroundImage: '/images/naruto-backgrounds/hinata.jpg',
    backdropFallbackImage: HIDDEN_LEAF_VILLAGE_ART,
    hasDedicatedArt: true,
    cursorFaceId: 'neji-hyuga',
    cursorSymbol: '/images/naruto-symbols/byakugan.svg',
    cursorGlow: '#c084fc',
    ambientGradient:
      'radial-gradient(circle at 78% 35%, rgba(167, 139, 250, 0.2), transparent 68%)',
  },
  'might-guy': {
    characterId: 'might-guy',
    characterName: 'Rock Lee',
    characterTitle: 'Eight Inner Gates Taijutsu',
    chakraLabel: 'Green energy',
    primaryColor: '#16a34a',
    secondaryColor: '#a3e635',
    accentText: '#86efac',
    buttonText: '#ffffff',
    surfaceTint: 'rgba(34, 197, 94, 0.15)',
    borderTint: 'rgba(74, 222, 128, 0.46)',
    ringColor: 'rgba(34, 197, 94, 0.92)',
    glowRgba: 'rgba(34, 197, 94, 0.78)',
    motif: 'gates',
    backgroundImage: '/images/naruto-backgrounds/rock-lee.jpg',
    backdropFallbackImage: HIDDEN_LEAF_VILLAGE_ART,
    hasDedicatedArt: true,
    cursorFaceId: 'might-guy',
    cursorSymbol: '/images/naruto-symbols/green-energy.svg',
    cursorGlow: '#22c55e',
    ambientGradient:
      'radial-gradient(circle at 78% 35%, rgba(34, 197, 94, 0.2), transparent 68%)',
  },
  'killer-bee': {
    characterId: 'killer-bee',
    characterName: 'Kakashi',
    characterTitle: 'Lightning Chakra Mastery',
    chakraLabel: 'Chidori lightning',
    primaryColor: '#0284c7',
    secondaryColor: '#cbd5e1',
    accentText: '#7dd3fc',
    buttonText: '#ffffff',
    surfaceTint: 'rgba(14, 165, 233, 0.15)',
    borderTint: 'rgba(56, 189, 248, 0.48)',
    ringColor: 'rgba(56, 189, 248, 0.92)',
    glowRgba: 'rgba(56, 189, 248, 0.78)',
    motif: 'chidori',
    backgroundImage: '/images/naruto-backgrounds/kakashi.jpg',
    backdropFallbackImage: HIDDEN_LEAF_VILLAGE_ART,
    hasDedicatedArt: true,
    cursorFaceId: 'killer-bee',
    cursorSymbol: '/images/naruto-symbols/chidori.svg',
    cursorGlow: '#38bdf8',
    ambientGradient:
      'radial-gradient(circle at 78% 35%, rgba(56, 189, 248, 0.2), transparent 68%)',
  },
  'obito-uchiha': {
    characterId: 'obito-uchiha',
    characterName: 'Minato',
    characterTitle: 'Flying Raijin Space-Time',
    chakraLabel: 'Flying Raijin',
    primaryColor: '#ca8a04',
    secondaryColor: '#fde047',
    accentText: '#fef08a',
    buttonText: '#ffffff',
    surfaceTint: 'rgba(234, 179, 8, 0.15)',
    borderTint: 'rgba(250, 204, 21, 0.48)',
    ringColor: 'rgba(250, 204, 21, 0.92)',
    glowRgba: 'rgba(250, 204, 21, 0.78)',
    motif: 'raijin',
    backgroundImage: '/images/naruto-backgrounds/minato.jpg',
    backdropFallbackImage: HIDDEN_LEAF_VILLAGE_ART,
    hasDedicatedArt: true,
    cursorFaceId: 'obito-uchiha',
    cursorSymbol: '/images/naruto-symbols/flying-raijin.svg',
    cursorGlow: '#facc15',
    ambientGradient:
      'radial-gradient(circle at 78% 35%, rgba(250, 204, 21, 0.2), transparent 68%)',
  },
};

// Centralized mapping from every DSA topicId to the 15 uploaded Naruto artwork panels & cursor symbols
export const LESSON_CHARACTER_MAP: Record<string, CharacterId> = {
  // Level 1 – Beginner
  'dsa-fundamentals': 'naruto-uzumaki',     // 1. DSA Introduction -> Naruto (Konoha spiral leaf, Orange)
  arrays: 'sasuke-uchiha',                  // 2. Arrays -> Sasuke (Sharingan, Purple)
  strings: 'sakura-haruno',                 // 4. Strings -> Sakura (Chakra diamond, Pink)
  'linear-search': 'shikamaru-nara',        // 5. Linear Search -> Shikamaru (Shadow possession, Dark green)
  'binary-search': 'itachi-uchiha',         // 6. Binary Search -> Itachi (Mangekyo Sharingan, Crimson red)
  'bubble-sort': 'rock-lee',                // 7. Bubble Sort -> Rock Lee (Green energy, Bright green)
  'selection-sort': 'gaara',                // 8. Selection Sort -> Gaara (Sand gourd symbol, Sand gold)
  'insertion-sort': 'minato-namikaze',      // Minato (Flying Raijin, Golden yellow)
  'basic-time-complexity': 'kakashi-hatake', // 3. Algorithms -> Kakashi (Chidori lightning, Electric blue)
  'basic-space-complexity': 'kakashi-hatake', // 3. Algorithms -> Kakashi (Chidori lightning, Electric blue)

  // Level 2 – Intermediate
  recursion: 'jiraiya',                     // 9. Recursion -> Jiraiya (Toad symbol, Red-orange)
  backtracking: 'jiraiya',
  'linked-list': 'hinata-hyuga',            // 10. Linked List -> Hinata (Byakugan, Lavender)
  'singly-linked-list': 'hinata-hyuga',
  'doubly-linked-list': 'hinata-hyuga',
  'circular-linked-list': 'hinata-hyuga',
  stack: 'madara-uchiha',                   // 11. Stack -> Madara (Rinnegan, Deep purple)
  queue: 'minato-namikaze',                 // 12. Queue -> Minato (Flying Raijin, Golden yellow)
  'circular-queue': 'minato-namikaze',
  hashing: 'kakashi-hatake',
  'two-pointers': 'sasuke-uchiha',
  'sliding-window': 'rock-lee',
  'prefix-sum': 'minato-namikaze',
  'bit-manipulation': 'kakashi-hatake',

  // Level 3 – Advanced
  trees: 'hashirama-senju',                 // 13. Trees -> Hashirama (Wood Style symbol, Forest green)
  'binary-trees': 'hashirama-senju',
  'binary-search-trees': 'hashirama-senju',
  'tree-traversals': 'hashirama-senju',
  heap: 'gaara',
  'priority-queue': 'gaara',
  graphs: 'pain',                           // 14. Graphs -> Pain (Rinnegan, Crimson red)
  bfs: 'pain',
  dfs: 'pain',
  'dijkstras-algorithm': 'pain',
  'greedy-algorithms': 'kakashi-hatake',
  'dynamic-programming': 'kurama',          // 15. Dynamic Programming -> Kurama (Nine-Tails chakra, Fiery orange)
  memoization: 'kurama',
  tabulation: 'kurama',
  trie: 'hashirama-senju',
  'segment-tree': 'hashirama-senju',
  'disjoint-set-union': 'pain',

  // Level 4 – Expert
  'advanced-graph-algorithms': 'pain',
  'floyd-warshall': 'madara-uchiha',
  'bellman-ford': 'pain',
  'topological-sorting': 'pain',
  'advanced-dynamic-programming': 'kurama',
  'bitmask-dp': 'kurama',
  'advanced-backtracking': 'itachi-uchiha',
  'kmp-algorithm': 'minato-namikaze',
  'rabin-karp-algorithm': 'kakashi-hatake',
  'advanced-data-structures': 'sasuke-uchiha',
  'competitive-programming': 'kurama',
  'interview-preparation': 'kurama',
};

export interface LessonVisualEntry {
  characterName: string;
  background: string;
  cursor: string;
  glow: string;
}

export const lessonVisualConfig: Record<string, LessonVisualEntry> = Object.fromEntries(
  Object.entries(LESSON_CHARACTER_MAP).map(([topicId, charId]) => {
    const theme = CHARACTER_THEMES[charId];
    return [
      topicId,
      {
        characterName: theme.characterName,
        background: theme.backgroundImage ?? HIDDEN_LEAF_VILLAGE_ART,
        cursor: theme.cursorSymbol,
        glow: theme.cursorGlow,
      },
    ];
  }),
);

let hasPreloadedVisuals = false;
export function preloadLessonVisuals(): void {
  if (typeof window === 'undefined' || hasPreloadedVisuals) return;
  hasPreloadedVisuals = true;

  const urls = new Set<string>([MAIN_CURSOR_CONFIG.symbol]);
  Object.values(lessonVisualConfig).forEach((entry) => {
    urls.add(entry.background);
    urls.add(entry.cursor);
  });

  urls.forEach((url) => {
    const img = new Image();
    img.decoding = 'async';
    img.src = url;
  });
}

const CHARACTER_ORDER: CharacterId[] = Object.keys(CHARACTER_THEMES) as CharacterId[];

export function getLessonCharacterTheme(
  topicId: string | null,
): LessonCharacterTheme | null {
  if (!topicId) return null;
  const fixedId = LESSON_CHARACTER_MAP[topicId];
  if (fixedId && CHARACTER_THEMES[fixedId]) {
    return CHARACTER_THEMES[fixedId];
  }
  let hash = 0;
  for (let i = 0; i < topicId.length; i++) {
    hash = (hash * 31 + topicId.charCodeAt(i)) >>> 0;
  }
  return CHARACTER_THEMES[CHARACTER_ORDER[hash % CHARACTER_ORDER.length]];
}

// Keep alias for compatibility with any existing imports
export const getLessonCursorTheme = getLessonCharacterTheme;

export function getNinjaRank(
  completedLessonsCount: number,
  badgesCount: number,
): {
  rank: string;
  kanji: string;
  color: string;
  nextRankAt: number;
} {
  const score = completedLessonsCount + badgesCount;
  if (score >= 45)
    return { rank: 'Hokage', kanji: '火影', color: '#f97316', nextRankAt: 60 };
  if (score >= 30)
    return {
      rank: 'Legendary Sannin',
      kanji: '伝説',
      color: '#facc15',
      nextRankAt: 45,
    };
  if (score >= 20)
    return {
      rank: 'Anbu Black Ops',
      kanji: '暗部',
      color: '#a855f7',
      nextRankAt: 30,
    };
  if (score >= 12)
    return { rank: 'Jonin', kanji: '上忍', color: '#ef4444', nextRankAt: 20 };
  if (score >= 6)
    return { rank: 'Chunin', kanji: '中忍', color: '#38bdf8', nextRankAt: 12 };
  if (score >= 2)
    return { rank: 'Genin', kanji: '下忍', color: '#22c55e', nextRankAt: 6 };
  return {
    rank: 'Academy Student',
    kanji: '忍者学校',
    color: '#a1a1aa',
    nextRankAt: 2,
  };
}
