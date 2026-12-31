import { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Compass,
  Flame,
  Headphones,
  PenTool,
  Play,
  Sparkles,
  Target,
  Volume2,
} from 'lucide-react';
import { CEFR_LEVELS, VOCABULARY_ITEMS } from '../data/vocabulary';
import { LESSONS } from '../data/lessons';
import {
  AppProgressState,
  ExerciseMode,
  Lesson,
  StudyDayLog,
  TabId,
  UserPreferences,
} from '../types/flamingo';
import {
  CATEGORY_LABELS_FA,
  formatNumber,
  formatPercent,
  getGreetingFa,
  speakEnglish,
} from '../utils/format';
import { isDueForReview } from '../utils/srs';
import { FLAMINGO_HERO_URL } from './BrandMark';

interface HomeViewProps {
  preferences: UserPreferences;
  progress: AppProgressState;
  todayLog: StudyDayLog;
  effectiveStreak: number;
  onNavigateTab: (tab: TabId) => void;
  onOpenLesson: (lesson: Lesson) => void;
  onStartExercise: (mode: ExerciseMode) => void;
}

export function HomeView({
  preferences,
  progress,
  todayLog,
  effectiveStreak,
  onNavigateTab,
  onOpenLesson,
  onStartExercise,
}: HomeViewProps) {
  const [heroFailed, setHeroFailed] = useState(false);
  const { digits } = preferences;

  const levelInfo =
    CEFR_LEVELS.find((l) => l.id === preferences.currentLevel) ?? CEFR_LEVELS[0];

  const goalPct = Math.min(
    100,
    preferences.dailyGoalXp > 0
      ? Math.round((todayLog.xp / preferences.dailyGoalXp) * 100)
      : 0,
  );

  // Pick the best lesson for "ادامه یادگیری"
  const nextLesson =
    (progress.lastLessonId &&
      LESSONS.find(
        (l) => l.id === progress.lastLessonId && !progress.completedLessonIds.includes(l.id),
      )) ||
    LESSONS.find(
      (l) =>
        l.level === preferences.currentLevel &&
        l.tier === 'free' &&
        !progress.completedLessonIds.includes(l.id),
    ) ||
    LESSONS.find((l) => l.tier === 'free' && !progress.completedLessonIds.includes(l.id)) ||
    LESSONS[0];

  // Today's quick lessons
  const todayLessons = [
    ...LESSONS.filter((l) => l.level === preferences.currentLevel && l.tier === 'free'),
    ...LESSONS.filter((l) => l.level !== preferences.currentLevel && l.tier === 'free'),
  ].slice(0, 4);

  const dueVocabCount = VOCABULARY_ITEMS.filter((v) =>
    isDueForReview(progress.srsCards[v.id]),
  ).length;
  const learnedVocabCount = Object.values(progress.srsCards).filter(
    (c) => c.repetitions >= 1,
  ).length;

  // Daily word spotlight (deterministic by day of month)
  const wordOfDay =
    VOCABULARY_ITEMS[new Date().getDate() % Math.min(12, VOCABULARY_ITEMS.length)];

  // Daily missions derived from actual todayLog
  const missions = [
    {
      id: 'm-lesson',
      title: 'تکمیل ۱ درس آموزشی',
      current: Math.min(1, todayLog.lessonsCompleted),
      target: 1,
      done: todayLog.lessonsCompleted >= 1,
      actionLabel: 'رفتن به درس',
      onAction: () => onOpenLesson(nextLesson),
    },
    {
      id: 'm-vocab',
      title: 'مرور ۵ واژه هوشمند',
      current: Math.min(5, todayLog.vocabReviewed),
      target: 5,
      done: todayLog.vocabReviewed >= 5,
      actionLabel: 'مرور واژگان',
      onAction: () => onStartExercise('srs'),
    },
    {
      id: 'm-ex',
      title: 'انجام ۵ تمرین تعاملی',
      current: Math.min(5, todayLog.exercisesCompleted),
      target: 5,
      done: todayLog.exercisesCompleted >= 5,
      actionLabel: 'شروع تمرین',
      onAction: () => onStartExercise('multiple-choice'),
    },
  ];

  const ringSize = 112;
  const stroke = 9;
  const radius = (ringSize - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (goalPct / 100) * circumference;

  const categoryIcon = (category: Lesson['category']) => {
    switch (category) {
      case 'vocabulary':
        return <BookOpen className="w-4 h-4 text-sky-500 dark:text-sky-400" />;
      case 'grammar':
        return <Compass className="w-4 h-4 text-violet-500 dark:text-violet-400" />;
      case 'listening':
        return <Headphones className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />;
      case 'reading':
        return <BookOpen className="w-4 h-4 text-amber-500 dark:text-amber-400" />;
      case 'writing':
        return <PenTool className="w-4 h-4 text-rose-500 dark:text-rose-400" />;
    }
  };

  return (
    <div className="space-y-6 animate-view-in">
      {/* Atmospheric Hero Banner — One Dominant Focal Anchor */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-200/80 dark:border-[#1f2d47] bg-[#0B1224] text-white">
        {!heroFailed && (
          <img
            src={FLAMINGO_HERO_URL}
            alt="پس‌زمینه آرام یادگیری زبان فلامینگو"
            referrerPolicy="no-referrer"
            onError={() => setHeroFailed(true)}
            className="absolute inset-0 w-full h-full object-cover object-left opacity-70"
          />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-l from-[#080D1A]/95 via-[#0B1328]/82 to-[#0B1328]/45"
          aria-hidden="true"
        />

        <div className="relative z-10 p-6 md:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            <div className="text-xs text-sky-200/90 flex items-center gap-2 flex-wrap">
              <span>{getGreetingFa()}، {preferences.displayName}</span>
              <span aria-hidden="true">·</span>
              <span>
                سطح فعلی: <span className="ltr-inline font-semibold">{levelInfo.id}</span> ({levelInfo.titleFa})
              </span>
            </div>

            <h1 className="text-2xl md:text-3xl font-bold tracking-tight leading-snug text-white">
              {progress.completedLessonIds.length === 0
                ? 'اولین قدم امروزت را در یادگیری انگلیسی بردار'
                : 'آماده‌ای مسیر یادگیری امروزت را ادامه دهی؟'}
            </h1>

            <p className="text-sm text-slate-200/90 leading-relaxed">
              درس پیشنهادی:{' '}
              <span className="font-semibold text-white">{nextLesson.titleFa}</span>
              {' · '}
              <span>{CATEGORY_LABELS_FA[nextLesson.category]}</span>
              {' · '}
              <span className="tabular-nums">{formatNumber(nextLesson.durationMin, digits)} دقیقه</span>
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenLesson(nextLesson)}
                className="flamingo-cta min-h-[48px] px-6 py-3 rounded-2xl text-sm font-semibold inline-flex items-center gap-2.5 cursor-pointer transition-transform active:scale-[0.98] shadow-lg shadow-violet-950/40 whitespace-nowrap"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>ادامه یادگیری</span>
              </button>

              {!progress.placementResult && (
                <button
                  type="button"
                  onClick={() => onStartExercise('placement')}
                  className="min-h-[48px] px-5 py-3 rounded-2xl text-sm font-medium bg-white/10 hover:bg-white/18 text-white border border-white/20 inline-flex items-center gap-2 cursor-pointer transition-colors whitespace-nowrap"
                >
                  <Target className="w-4 h-4 text-sky-300" />
                  <span>آزمون تعیین سطح</span>
                </button>
              )}
            </div>
          </div>

          {/* Daily Goal Progress Ring */}
          <div className="flex items-center gap-4 lg:flex-col lg:items-center lg:text-center bg-white/8 backdrop-blur-md border border-white/15 rounded-2xl p-4 shrink-0 min-w-[180px]">
            <div className="relative flex items-center justify-center shrink-0">
              <svg width={ringSize} height={ringSize} className="-rotate-90" aria-hidden="true">
                <circle
                  cx={ringSize / 2}
                  cy={ringSize / 2}
                  r={radius}
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth={stroke}
                  fill="none"
                />
                <circle
                  cx={ringSize / 2}
                  cy={ringSize / 2}
                  r={radius}
                  stroke="url(#goalGradient)"
                  strokeWidth={stroke}
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  fill="none"
                />
                <defs>
                  <linearGradient id="goalGradient" x1="0" y1="0" x2="1" y2="1">
                    <stop stopColor="#38BDF8" />
                    <stop offset="1" stopColor="#A78BFA" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xl font-bold tabular-nums text-white">
                  {formatPercent(goalPct, digits)}
                </span>
                <span className="text-[11px] text-slate-300">هدف امروز</span>
              </div>
            </div>
            <div className="space-y-0.5 text-sm">
              <div className="font-semibold text-white tabular-nums">
                {formatNumber(todayLog.xp, digits)} از {formatNumber(preferences.dailyGoalXp, digits)} XP
              </div>
              <div className="text-xs text-slate-300">
                {todayLog.xp >= preferences.dailyGoalXp
                  ? 'هدف روزانه امروز تکمیل شد'
                  : 'با یک درس یا مرور به هدف می‌رسی'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Metrics Strip — Clean unboxed tabular numerals */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4" aria-label="خلاصه عملکرد">
        <div className="flamingo-surface rounded-2xl p-4 space-y-1">
          <div className="text-xs text-slate-500 dark:text-slate-400">واژگان آموخته‌شده</div>
          <div className="text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-100">
            {formatNumber(learnedVocabCount, digits)}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            از {formatNumber(VOCABULARY_ITEMS.length, digits)} واژه محلی
          </div>
        </div>

        <div className="flamingo-surface rounded-2xl p-4 space-y-1">
          <div className="text-xs text-slate-500 dark:text-slate-400">کل امتیاز XP</div>
          <div className="text-2xl font-bold tabular-nums text-violet-600 dark:text-violet-400">
            {formatNumber(progress.totalXp, digits)}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            امروز: +{formatNumber(todayLog.xp, digits)}
          </div>
        </div>

        <div className="flamingo-surface rounded-2xl p-4 space-y-1">
          <div className="text-xs text-slate-500 dark:text-slate-400">روزهای پیوسته</div>
          <div className="text-2xl font-bold tabular-nums text-amber-600 dark:text-amber-400 inline-flex items-center gap-1.5">
            <Flame className="w-5 h-5" />
            <span>{formatNumber(effectiveStreak, digits)}</span>
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            رکورد: {formatNumber(progress.longestStreak, digits)} روز
          </div>
        </div>

        <button
          type="button"
          onClick={() => onStartExercise('srs')}
          className="flamingo-surface rounded-2xl p-4 space-y-1 text-right hover:border-sky-400/60 dark:hover:border-sky-500/50 transition-colors cursor-pointer"
        >
          <div className="text-xs text-slate-500 dark:text-slate-400">مرورهای هوشمند امروز</div>
          <div className="text-2xl font-bold tabular-nums text-sky-600 dark:text-sky-400">
            {formatNumber(dueVocabCount, digits)}
          </div>
          <div className="text-xs text-sky-600 dark:text-sky-400 inline-flex items-center gap-1">
            <span>شروع مرور</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </div>
        </button>
      </section>

      {/* Two-Column Content Rhythm: Daily Missions + Word Spotlight & Today's Lessons */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Daily Missions */}
        <section className="lg:col-span-5 flamingo-surface rounded-2xl p-5 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                مأموریت‌های روزانه
              </h2>
              <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {formatNumber(missions.filter((m) => m.done).length, digits)}/{formatNumber(missions.length, digits)} تکمیل‌شده
              </span>
            </div>

            <div className="divide-y divide-slate-200 dark:divide-[#1f2d47]">
              {missions.map((mission) => {
                const pct = Math.round((mission.current / mission.target) * 100);
                return (
                  <div key={mission.id} className="py-3.5 first:pt-1 last:pb-1 space-y-2">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 ${
                            mission.done
                              ? 'text-emerald-500 dark:text-emerald-400'
                              : 'text-slate-400 dark:text-slate-500'
                          }`}
                        />
                        <span
                          className={`text-sm font-medium truncate ${
                            mission.done
                              ? 'text-slate-500 dark:text-slate-400 line-through'
                              : 'text-slate-900 dark:text-slate-100'
                          }`}
                        >
                          {mission.title}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={mission.onAction}
                        className="text-xs font-medium text-violet-600 dark:text-violet-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer min-h-[32px]"
                      >
                        {mission.done ? 'مرور دوباره' : mission.actionLabel}
                      </button>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${
                            mission.done ? 'bg-emerald-500' : 'bg-violet-500'
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
                        {formatNumber(mission.current, digits)}/{formatNumber(mission.target, digits)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Word of the Day embedded cleanly */}
          <div className="pt-4 border-t border-slate-200 dark:border-[#1f2d47] space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs text-slate-500 dark:text-slate-400 inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-sky-500" />
                <span>واژه پیشنهادی امروز</span>
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 ltr-inline">
                {wordOfDay.level} · {wordOfDay.partOfSpeech}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-lg font-bold font-en text-slate-900 dark:text-white text-right">
                  {wordOfDay.word}
                </div>
                <div className="text-xs font-en text-slate-500 dark:text-slate-400 text-right">
                  {wordOfDay.phonetic}
                </div>
              </div>
              <button
                type="button"
                onClick={() => speakEnglish(wordOfDay.word)}
                className="min-w-[44px] min-h-[44px] rounded-xl flamingo-subtle flex items-center justify-center text-sky-600 dark:text-sky-400 hover:bg-sky-500/15 transition-colors cursor-pointer"
                aria-label={`پخش تلفظ ${wordOfDay.word}`}
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>

            <div className="text-sm font-medium text-slate-800 dark:text-slate-200">
              {wordOfDay.translationFa}
            </div>
            <p className="text-xs font-en text-slate-500 dark:text-slate-400 leading-relaxed text-right">
              {wordOfDay.exampleEn}
            </p>
          </div>
        </section>

        {/* Quick Access to Today's Lessons */}
        <section className="lg:col-span-7 flamingo-surface rounded-2xl p-5 flex flex-col">
          <div className="flex items-center justify-between gap-2 mb-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              دسترسی سریع به درس‌های امروز
            </h2>
            <button
              type="button"
              onClick={() => onNavigateTab('learning')}
              className="text-xs font-medium text-violet-600 dark:text-violet-400 hover:underline inline-flex items-center gap-1 cursor-pointer whitespace-nowrap min-h-[32px]"
            >
              <span>مشاهده همه دوره‌ها</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="divide-y divide-slate-200 dark:divide-[#1f2d47] flex-1">
            {todayLessons.map((lesson) => {
              const completed = progress.completedLessonIds.includes(lesson.id);
              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => onOpenLesson(lesson)}
                  className="w-full py-3.5 first:pt-1 last:pb-1 flex items-center justify-between gap-4 text-right hover:opacity-85 transition-opacity cursor-pointer group min-h-[60px]"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-xl flamingo-subtle flex items-center justify-center shrink-0">
                      {categoryIcon(lesson.category)}
                    </div>
                    <div className="min-w-0 space-y-0.5">
                      <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                        {lesson.titleFa}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5 flex-wrap">
                        <span className="ltr-inline">{lesson.level}</span>
                        <span aria-hidden="true">·</span>
                        <span>{CATEGORY_LABELS_FA[lesson.category]}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{formatNumber(lesson.durationMin, digits)} دقیقه</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">+{formatNumber(lesson.xpReward, digits)} XP</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {completed && (
                      <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400 whitespace-nowrap">
                        تکمیل‌شده
                      </span>
                    )}
                    <ArrowLeft className="w-4 h-4 text-slate-400 group-hover:text-violet-500 transition-colors" />
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
