export type LevelId = 'beginner' | 'intermediate' | 'advanced' | 'expert';

export type LanguageMode = 'en' | 'ta' | 'both';

export type CodeLanguage = 'python' | 'java' | 'cpp';

export type QuestionType =
  | 'mcq'
  | 'predict-output'
  | 'find-error'
  | 'concept'
  | 'real-world'
  | 'coding-logic';

export type QuestionDifficulty = 'easy' | 'medium' | 'hard';

export interface BilingualText {
  en: string;
  ta: string;
}

export interface RealWorldExample {
  title: BilingualText;
  description: BilingualText;
  takeaway: BilingualText;
}

export interface CodeLineExplanation {
  lineNumber: number;
  code: string;
  explanation: BilingualText;
}

export interface LanguageProgram {
  code: string;
  output: string;
  lineExplanations: CodeLineExplanation[];
}

export interface ComplexityMetric {
  label: string;
  value: string;
  note: BilingualText;
}

export interface VisualizationConfig {
  mode:
    | 'fundamentals'
    | 'array'
    | 'string'
    | 'linear-search'
    | 'binary-search'
    | 'bubble-sort'
    | 'selection-sort'
    | 'insertion-sort'
    | 'time-complexity'
    | 'space-complexity';
  initialData: number[];
  initialTarget?: number;
  initialText?: string;
  description: BilingualText;
}

export interface QuizQuestion {
  id: string;
  type: QuestionType;
  difficulty: QuestionDifficulty;
  answerMode: 'mcq' | 'code';
  question: BilingualText;
  codeSnippet?: string;
  options: BilingualText[]; // Always 4 options for MCQs
  correctOptionIndex: number; // 0..3 for mcq
  acceptedCodeAnswers?: string[]; // Valid code expressions/snippets for code answerMode
  codePlaceholder?: string;
  hint: BilingualText;
  explanation: BilingualText;
}

export interface LessonContent {
  topicId: string;
  definition: BilingualText;
  concept: {
    summary: BilingualText;
    keyPoints: BilingualText[];
  };
  realWorldExamples: RealWorldExample[];
  visualization: VisualizationConfig;
  programs: Record<CodeLanguage, LanguageProgram>;
  complexity: {
    timeBest: string;
    timeAverage: string;
    timeWorst: string;
    space: string;
    metrics: ComplexityMetric[];
    explanation: BilingualText;
  };
  quiz: QuizQuestion[];
}

export interface TopicMeta {
  id: string;
  order: number;
  levelId: LevelId;
  title: string;
  tamilTitle: string;
  shortDescription: BilingualText;
  estimatedMinutes: number;
  targetComplexity: string;
  prerequisites: string[];
  hasFullLesson: boolean;
}

export interface LevelMeta {
  id: LevelId;
  number: 1 | 2 | 3 | 4;
  name: string;
  tamilName: string;
  difficultyLabel: string;
  subtitle: BilingualText;
  unlockRequirement: BilingualText;
  topics: TopicMeta[];
}

export interface QuizAttemptRecord {
  scorePercentage: number;
  correctCount: number;
  totalQuestions: number;
  timeTakenSeconds: number;
  passed: boolean;
  timestamp: number;
}

export interface TopicQuizStats {
  bestScore: number;
  latestScore: number;
  passed: boolean;
  attemptsCount: number;
  lastTimeTakenSeconds: number;
  history: QuizAttemptRecord[];
}

export interface EarnedBadgeRecord {
  badgeId: string;
  unlockedAt: number;
  sourceLessonId?: string;
}

export interface StreakData {
  activeDates: string[]; // Local YYYY-MM-DD dates
  longestStreak: number;
  unlockedMilestones: number[];
}

export interface LessonCompletionRecord {
  topicId: string;
  completedAt: number;
  scorePercentage?: number;
}

export interface UserProfileMeta {
  username: string;
  avatarBadgeId: string;
}

export interface CertificateRecord {
  fullName: string;
  certificateId: string;
  issuedAt: number;
}

export interface LevelCertificateRecord {
  levelId: LevelId;
  levelName: string;
  courseName: string;
  fullName: string;
  startDate: number;
  completionDate: number;
  certificateId: string;
  generatedAt: number;
}

export interface UserProgressState {
  completedLessons: string[];
  bookmarkedTopics: string[];
  quizStats: Record<string, TopicQuizStats>;
  lastVisitedTopicId: string | null;
  languageMode: LanguageMode;
  preferredCodeLanguage: CodeLanguage;
  unlockedBadges: Record<string, EarnedBadgeRecord>;
  streak: StreakData;
  completionHistory: LessonCompletionRecord[];
  profile: UserProfileMeta;
  courseStartedAt?: number | null;
  levelCompletionDates?: Partial<Record<LevelId, number>>;
  levelCertificates?: Partial<Record<LevelId, LevelCertificateRecord>>;
  certificate?: CertificateRecord | null;
}

export interface QuizUserAnswer {
  questionId: string;
  selectedOptionIndex: number | null;
  codeAnswer: string;
  isCorrect: boolean;
  submitted: boolean;
}

export type BadgeRarity = 'Common' | 'Rare' | 'Epic' | 'Legendary' | 'Mythic';

export interface NarutoBadgeMeta {
  id: string;
  name: string;
  title: string;
  rarity: BadgeRarity;
  primaryColor: string;
  secondaryColor: string;
  unlockTopicId: string;
  unlockCondition: string;
}

export type CharacterId =
  | 'naruto-uzumaki'
  | 'sasuke-uchiha'
  | 'sakura-haruno'
  | 'kakashi-hatake'
  | 'itachi-uchiha'
  | 'rock-lee'
  | 'gaara'
  | 'shikamaru-nara'
  | 'hinata-hyuga'
  | 'minato-namikaze'
  | 'jiraiya'
  | 'tsunade'
  | 'neji-hyuga'
  | 'might-guy'
  | 'killer-bee'
  | 'hashirama-senju'
  | 'pain'
  | 'madara-uchiha'
  | 'obito-uchiha'
  | 'kurama';

export interface LessonCursorTheme {
  characterId: CharacterId;
  characterName: string;
  chakraLabel: string;
  primaryColor: string;
  secondaryColor: string;
  ringColor: string;
  glowRgba: string;
  motif:
    | 'rasengan'
    | 'sakura'
    | 'chidori'
    | 'sharingan'
    | 'gates'
    | 'sand'
    | 'shadow'
    | 'raijin'
    | 'mangekyo'
    | 'byakugan'
    | 'rinnegan'
    | 'sage';
}

export interface LessonCharacterTheme extends LessonCursorTheme {
  characterTitle: string;
  backgroundImage: string | null;
  backdropFallbackImage: string;
  hasDedicatedArt: boolean;
  cursorFaceId: CharacterId;
  cursorSymbol: string;
  cursorGlow: string;
  accentText: string;
  buttonText: string;
  surfaceTint: string;
  borderTint: string;
  ambientGradient: string;
}
