import { useCallback, useEffect, useState } from 'react';
import {
  AppProgressState,
  CEFRLevel,
  FlamingoData,
  PlacementResult,
  SkillCategory,
  SRSRating,
  StudyDayLog,
  UserPreferences,
} from '../types/flamingo';
import { getTodayKey, getYesterdayKey } from '../utils/format';
import { reviewSRSCard } from '../utils/srs';

const STORAGE_KEY = 'flamingo_english_store_v1';
const DATA_VERSION = 1;

export const DEFAULT_PREFERENCES: UserPreferences = {
  displayName: 'زبان‌آموز فلامینگو',
  currentLevel: 'A1',
  dailyGoalXp: 60,
  theme: 'dark',
  digits: 'fa',
  fontSize: 'md',
  notificationsEnabled: true,
  reminderTime: '20:00',
};

export function createInitialProgress(): AppProgressState {
  return {
    totalXp: 0,
    streakDays: 0,
    longestStreak: 0,
    lastActiveDateKey: null,
    completedLessonIds: [],
    lastLessonId: null,
    favoriteVocabIds: [],
    srsCards: {},
    categoryStats: {
      vocabulary: { correct: 0, total: 0 },
      grammar: { correct: 0, total: 0 },
      listening: { correct: 0, total: 0 },
      reading: { correct: 0, total: 0 },
      writing: { correct: 0, total: 0 },
    },
    dailyLogs: {},
    totalMinutes: 0,
    placementResult: null,
    timedBestScore: 0,
    freeLessonsUsedToday: {
      dateKey: getTodayKey(),
      count: 0,
    },
  };
}

export function createDefaultData(): FlamingoData {
  return {
    version: DATA_VERSION,
    preferences: { ...DEFAULT_PREFERENCES },
    progress: createInitialProgress(),
  };
}

function loadStore(): FlamingoData {
  if (typeof window === 'undefined') return createDefaultData();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultData();
    const parsed = JSON.parse(raw) as Partial<FlamingoData>;
    if (!parsed || typeof parsed !== 'object') return createDefaultData();
    const base = createDefaultData();
    return {
      version: DATA_VERSION,
      preferences: { ...base.preferences, ...(parsed.preferences ?? {}) },
      progress: {
        ...base.progress,
        ...(parsed.progress ?? {}),
        categoryStats: {
          ...base.progress.categoryStats,
          ...(parsed.progress?.categoryStats ?? {}),
        },
        srsCards: parsed.progress?.srsCards ?? {},
        dailyLogs: parsed.progress?.dailyLogs ?? {},
        completedLessonIds: Array.isArray(parsed.progress?.completedLessonIds)
          ? parsed.progress.completedLessonIds
          : [],
        favoriteVocabIds: Array.isArray(parsed.progress?.favoriteVocabIds)
          ? parsed.progress.favoriteVocabIds
          : [],
      },
    };
  } catch {
    return createDefaultData();
  }
}

function getOrCreateTodayLog(
  logs: Record<string, StudyDayLog>,
  todayKey: string,
): StudyDayLog {
  return (
    logs[todayKey] ?? {
      dateKey: todayKey,
      xp: 0,
      minutes: 0,
      exercisesCompleted: 0,
      vocabReviewed: 0,
      lessonsCompleted: 0,
    }
  );
}

function computeNextStreak(prev: AppProgressState, todayKey: string): {
  streakDays: number;
  longestStreak: number;
} {
  if (prev.lastActiveDateKey === todayKey) {
    const s = Math.max(1, prev.streakDays);
    return { streakDays: s, longestStreak: Math.max(prev.longestStreak, s) };
  }
  const yesterdayKey = getYesterdayKey();
  if (prev.lastActiveDateKey === yesterdayKey) {
    const s = prev.streakDays + 1;
    return { streakDays: s, longestStreak: Math.max(prev.longestStreak, s) };
  }
  return { streakDays: 1, longestStreak: Math.max(prev.longestStreak, 1) };
}

export function useFlamingoStore() {
  const [data, setData] = useState<FlamingoData>(loadStore);

  // Persist locally on every change (offline-first)
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Storage quota full or unavailable
    }
  }, [data]);

  // Sync root document theme & font scale immediately
  useEffect(() => {
    const root = document.documentElement;
    if (data.preferences.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.setAttribute('data-font-scale', data.preferences.fontSize);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute(
        'content',
        data.preferences.theme === 'dark' ? '#080D1A' : '#F4F6FB',
      );
    }
  }, [data.preferences.theme, data.preferences.fontSize]);

  const updatePreferences = useCallback((patch: Partial<UserPreferences>) => {
    setData((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, ...patch },
    }));
  }, []);

  const recordExerciseAnswer = useCallback(
    (category: SkillCategory, isCorrect: boolean, xpEarned = 0, minutes = 0.6) => {
      setData((prev) => {
        const todayKey = getTodayKey();
        const todayLog = getOrCreateTodayLog(prev.progress.dailyLogs, todayKey);
        const streak = computeNextStreak(prev.progress, todayKey);
        const cat = prev.progress.categoryStats[category];

        return {
          ...prev,
          progress: {
            ...prev.progress,
            totalXp: prev.progress.totalXp + xpEarned,
            totalMinutes: prev.progress.totalMinutes + minutes,
            lastActiveDateKey: todayKey,
            ...streak,
            categoryStats: {
              ...prev.progress.categoryStats,
              [category]: {
                correct: cat.correct + (isCorrect ? 1 : 0),
                total: cat.total + 1,
              },
            },
            dailyLogs: {
              ...prev.progress.dailyLogs,
              [todayKey]: {
                ...todayLog,
                xp: todayLog.xp + xpEarned,
                minutes: todayLog.minutes + minutes,
                exercisesCompleted: todayLog.exercisesCompleted + 1,
              },
            },
          },
        };
      });
    },
    [],
  );

  const completeLesson = useCallback(
    (lessonId: string, xpReward: number, durationMin: number) => {
      setData((prev) => {
        const todayKey = getTodayKey();
        const todayLog = getOrCreateTodayLog(prev.progress.dailyLogs, todayKey);
        const streak = computeNextStreak(prev.progress, todayKey);
        const alreadyCompleted = prev.progress.completedLessonIds.includes(lessonId);
        const earnedXp = alreadyCompleted ? Math.round(xpReward * 0.4) : xpReward;

        const usedToday =
          prev.progress.freeLessonsUsedToday.dateKey === todayKey
            ? prev.progress.freeLessonsUsedToday.count
            : 0;

        return {
          ...prev,
          progress: {
            ...prev.progress,
            totalXp: prev.progress.totalXp + earnedXp,
            totalMinutes: prev.progress.totalMinutes + durationMin,
            lastActiveDateKey: todayKey,
            lastLessonId: lessonId,
            ...streak,
            completedLessonIds: alreadyCompleted
              ? prev.progress.completedLessonIds
              : [...prev.progress.completedLessonIds, lessonId],
            freeLessonsUsedToday: {
              dateKey: todayKey,
              count: alreadyCompleted ? usedToday : usedToday + 1,
            },
            dailyLogs: {
              ...prev.progress.dailyLogs,
              [todayKey]: {
                ...todayLog,
                xp: todayLog.xp + earnedXp,
                minutes: todayLog.minutes + durationMin,
                lessonsCompleted: todayLog.lessonsCompleted + (alreadyCompleted ? 0 : 1),
              },
            },
          },
        };
      });
    },
    [],
  );

  const markLastLesson = useCallback((lessonId: string) => {
    setData((prev) => ({
      ...prev,
      progress: {
        ...prev.progress,
        lastLessonId: lessonId,
      },
    }));
  }, []);

  const toggleFavoriteVocab = useCallback((vocabId: string) => {
    setData((prev) => {
      const exists = prev.progress.favoriteVocabIds.includes(vocabId);
      return {
        ...prev,
        progress: {
          ...prev.progress,
          favoriteVocabIds: exists
            ? prev.progress.favoriteVocabIds.filter((id) => id !== vocabId)
            : [...prev.progress.favoriteVocabIds, vocabId],
        },
      };
    });
  }, []);

  const submitSRSReview = useCallback((vocabId: string, rating: SRSRating) => {
    setData((prev) => {
      const todayKey = getTodayKey();
      const todayLog = getOrCreateTodayLog(prev.progress.dailyLogs, todayKey);
      const streak = computeNextStreak(prev.progress, todayKey);
      const nextCard = reviewSRSCard(prev.progress.srsCards[vocabId], vocabId, rating);
      const xpEarned = rating === 'again' ? 2 : rating === 'hard' ? 5 : rating === 'good' ? 8 : 10;
      const vocabStat = prev.progress.categoryStats.vocabulary;
      const isCorrect = rating !== 'again';

      return {
        ...prev,
        progress: {
          ...prev.progress,
          totalXp: prev.progress.totalXp + xpEarned,
          totalMinutes: prev.progress.totalMinutes + 0.5,
          lastActiveDateKey: todayKey,
          ...streak,
          srsCards: {
            ...prev.progress.srsCards,
            [vocabId]: nextCard,
          },
          categoryStats: {
            ...prev.progress.categoryStats,
            vocabulary: {
              correct: vocabStat.correct + (isCorrect ? 1 : 0),
              total: vocabStat.total + 1,
            },
          },
          dailyLogs: {
            ...prev.progress.dailyLogs,
            [todayKey]: {
              ...todayLog,
              xp: todayLog.xp + xpEarned,
              minutes: todayLog.minutes + 0.5,
              vocabReviewed: todayLog.vocabReviewed + 1,
            },
          },
        },
      };
    });
  }, []);

  const savePlacementResult = useCallback((result: PlacementResult) => {
    setData((prev) => {
      const todayKey = getTodayKey();
      const todayLog = getOrCreateTodayLog(prev.progress.dailyLogs, todayKey);
      const streak = computeNextStreak(prev.progress, todayKey);
      const xpEarned = 40;
      return {
        ...prev,
        preferences: {
          ...prev.preferences,
          currentLevel: result.level as CEFRLevel,
        },
        progress: {
          ...prev.progress,
          totalXp: prev.progress.totalXp + xpEarned,
          totalMinutes: prev.progress.totalMinutes + 5,
          lastActiveDateKey: todayKey,
          ...streak,
          placementResult: result,
          dailyLogs: {
            ...prev.progress.dailyLogs,
            [todayKey]: {
              ...todayLog,
              xp: todayLog.xp + xpEarned,
              minutes: todayLog.minutes + 5,
            },
          },
        },
      };
    });
  }, []);

  const recordTimedQuizScore = useCallback((score: number) => {
    setData((prev) => ({
      ...prev,
      progress: {
        ...prev.progress,
        timedBestScore: Math.max(prev.progress.timedBestScore, score),
      },
    }));
  }, []);

  const exportBackupJson = useCallback((): string => {
    return JSON.stringify(data, null, 2);
  }, [data]);

  const importBackupJson = useCallback((rawJson: string): { ok: boolean; error?: string } => {
    try {
      const parsed = JSON.parse(rawJson) as Partial<FlamingoData>;
      if (!parsed || typeof parsed !== 'object' || !parsed.preferences || !parsed.progress) {
        return { ok: false, error: 'ساختار فایل پشتیبان معتبر نیست.' };
      }
      const base = createDefaultData();
      setData({
        version: DATA_VERSION,
        preferences: { ...base.preferences, ...parsed.preferences },
        progress: {
          ...base.progress,
          ...parsed.progress,
          categoryStats: {
            ...base.progress.categoryStats,
            ...(parsed.progress.categoryStats ?? {}),
          },
          srsCards: parsed.progress.srsCards ?? {},
          dailyLogs: parsed.progress.dailyLogs ?? {},
          completedLessonIds: Array.isArray(parsed.progress.completedLessonIds)
            ? parsed.progress.completedLessonIds
            : [],
          favoriteVocabIds: Array.isArray(parsed.progress.favoriteVocabIds)
            ? parsed.progress.favoriteVocabIds
            : [],
        },
      });
      return { ok: true };
    } catch {
      return { ok: false, error: 'خواندن فایل JSON انجام نشد.' };
    }
  }, []);

  const resetAllData = useCallback(() => {
    const fresh = createDefaultData();
    setData(fresh);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // ignore
    }
  }, []);

  // Derive active streak (resets display to 0 if last active was before yesterday)
  const todayKey = getTodayKey();
  const yesterdayKey = getYesterdayKey();
  const effectiveStreak =
    data.progress.lastActiveDateKey === todayKey ||
    data.progress.lastActiveDateKey === yesterdayKey
      ? data.progress.streakDays
      : 0;

  const todayLog = getOrCreateTodayLog(data.progress.dailyLogs, todayKey);

  return {
    data,
    preferences: data.preferences,
    progress: data.progress,
    effectiveStreak,
    todayLog,
    updatePreferences,
    recordExerciseAnswer,
    completeLesson,
    markLastLesson,
    toggleFavoriteVocab,
    submitSRSReview,
    savePlacementResult,
    recordTimedQuizScore,
    exportBackupJson,
    importBackupJson,
    resetAllData,
  };
}
