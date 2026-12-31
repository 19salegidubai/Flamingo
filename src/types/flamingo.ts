export type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export type SkillCategory = 'vocabulary' | 'grammar' | 'listening' | 'reading' | 'writing';

export type TabId = 'home' | 'learning' | 'practice' | 'progress' | 'profile';

export type ThemePref = 'dark' | 'light';
export type DigitFormat = 'fa' | 'en';
export type FontSizePref = 'sm' | 'md' | 'lg';

export interface LevelInfo {
  id: CEFRLevel;
  titleFa: string;
  subtitleEn: string;
  descriptionFa: string;
  tier: 'free' | 'pro';
  order: number;
}

export interface VocabularyItem {
  id: string;
  word: string;
  phonetic: string;
  partOfSpeech: string;
  translationFa: string;
  exampleEn: string;
  exampleFa: string;
  level: CEFRLevel;
  topicFa: string;
  synonyms?: string[];
  antonyms?: string[];
}

export interface GrammarExample {
  en: string;
  fa: string;
  noteFa?: string;
}

export interface GrammarSection {
  titleFa: string;
  explanationFa: string;
  formula?: string;
  examples: GrammarExample[];
}

export interface LessonQuizQuestion {
  id: string;
  promptFa: string;
  promptEn?: string;
  options: string[];
  correctIndex: number;
  explanationFa: string;
}

export interface Lesson {
  id: string;
  level: CEFRLevel;
  chapterFa: string;
  titleFa: string;
  titleEn: string;
  category: SkillCategory;
  durationMin: number;
  xpReward: number;
  tier: 'free' | 'pro';
  summaryFa: string;
  // Category-specific content payloads
  vocabIds?: string[];
  grammarSections?: GrammarSection[];
  listeningScriptEn?: string;
  listeningTitleFa?: string;
  readingPassageEn?: string;
  readingTranslationFa?: string;
  writingPromptFa?: string;
  writingChecklistFa?: string[];
  writingWordBank?: string[];
  writingModelAnswerEn?: string;
  quiz: LessonQuizQuestion[];
}

export type ExerciseMode =
  | 'placement'
  | 'srs'
  | 'multiple-choice'
  | 'matching'
  | 'sentence-builder'
  | 'fill-blank'
  | 'correct-sentence'
  | 'listening'
  | 'timed-quiz';

export interface PracticeQuestion {
  id: string;
  mode: Exclude<ExerciseMode, 'placement' | 'srs' | 'matching'>;
  level: CEFRLevel;
  category: SkillCategory;
  promptFa: string;
  sentenceEn?: string;
  audioTextEn?: string;
  options?: string[];
  correctOptionIndex?: number;
  // For sentence-builder
  wordTokens?: string[];
  targetSentenceEn?: string;
  explanationFa: string;
}

export interface PlacementQuestion {
  id: string;
  level: CEFRLevel;
  category: SkillCategory;
  promptFa: string;
  stemEn: string;
  options: string[];
  correctIndex: number;
  explanationFa: string;
}

export interface SRSCardState {
  vocabId: string;
  intervalDays: number;
  easeFactor: number;
  repetitions: number;
  lapses: number;
  dueAt: number; // epoch ms
  lastReviewedAt?: number;
}

export type SRSRating = 'again' | 'hard' | 'good' | 'easy';

export interface CategoryStats {
  correct: number;
  total: number;
}

export interface StudyDayLog {
  dateKey: string; // YYYY-MM-DD
  xp: number;
  minutes: number;
  exercisesCompleted: number;
  vocabReviewed: number;
  lessonsCompleted: number;
}

export interface PlacementResult {
  level: CEFRLevel;
  score: number;
  total: number;
  percentage: number;
  completedAt: number;
  categoryBreakdown: Record<SkillCategory, CategoryStats>;
}

export interface UserPreferences {
  displayName: string;
  currentLevel: CEFRLevel;
  dailyGoalXp: number;
  theme: ThemePref;
  digits: DigitFormat;
  fontSize: FontSizePref;
  notificationsEnabled: boolean;
  reminderTime: string;
}

export interface AppProgressState {
  totalXp: number;
  streakDays: number;
  longestStreak: number;
  lastActiveDateKey: string | null;
  completedLessonIds: string[];
  lastLessonId: string | null;
  favoriteVocabIds: string[];
  srsCards: Record<string, SRSCardState>;
  categoryStats: Record<SkillCategory, CategoryStats>;
  dailyLogs: Record<string, StudyDayLog>;
  totalMinutes: number;
  placementResult: PlacementResult | null;
  timedBestScore: number;
  freeLessonsUsedToday: {
    dateKey: string;
    count: number;
  };
}

export interface FlamingoData {
  version: number;
  preferences: UserPreferences;
  progress: AppProgressState;
}

export interface AchievementDef {
  id: string;
  titleFa: string;
  descriptionFa: string;
  target: number;
  iconName: 'flame' | 'book' | 'award' | 'target' | 'star' | 'clock' | 'check' | 'compass';
  getValue: (progress: AppProgressState) => number;
}
