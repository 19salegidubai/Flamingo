import { useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  Flame,
  Star,
  Target,
} from 'lucide-react';
import { ACHIEVEMENTS } from '../data/assessments';
import { LESSONS } from '../data/lessons';
import {
  AchievementDef,
  AppProgressState,
  SkillCategory,
  UserPreferences,
} from '../types/flamingo';
import {
  CATEGORY_LABELS_FA,
  formatDurationFa,
  formatNumber,
  formatPercent,
  getPastDateKeys,
  getShortDayLabel,
  getShortWeekdayFa,
} from '../utils/format';

interface ProgressViewProps {
  preferences: UserPreferences;
  progress: AppProgressState;
  effectiveStreak: number;
}

export function ProgressView({
  preferences,
  progress,
  effectiveStreak,
}: ProgressViewProps) {
  const [range, setRange] = useState<'week' | 'month'>('week');
  const { digits } = preferences;

  const daysCount = range === 'week' ? 7 : 30;
  const dateKeys = getPastDateKeys(daysCount);
  const chartData = dateKeys.map((key) => {
    const log = progress.dailyLogs[key];
    return {
      key,
      label: range === 'week' ? getShortWeekdayFa(key) : getShortDayLabel(key, digits),
      xp: log?.xp ?? 0,
      minutes: log?.minutes ?? 0,
    };
  });

  const maxXp = Math.max(preferences.dailyGoalXp, ...chartData.map((d) => d.xp), 20);
  const totalRangeXp = chartData.reduce((acc, d) => acc + d.xp, 0);

  // Real totals from categoryStats
  const allCategories = Object.keys(progress.categoryStats) as SkillCategory[];
  const totalCorrect = allCategories.reduce((acc, k) => acc + progress.categoryStats[k].correct, 0);
  const totalAnswered = allCategories.reduce((acc, k) => acc + progress.categoryStats[k].total, 0);
  const overallAccuracy = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

  const vocabLearned = Object.values(progress.srsCards).filter((c) => c.repetitions >= 1).length;

  // Honest areas requiring improvement (only computed when user has real answers)
  const weakAreas = allCategories
    .map((cat) => {
      const st = progress.categoryStats[cat];
      const acc = st.total > 0 ? Math.round((st.correct / st.total) * 100) : null;
      return { cat, acc, total: st.total };
    })
    .filter((item) => item.acc !== null && item.acc < 75)
    .sort((a, b) => (a.acc ?? 100) - (b.acc ?? 100));

  const renderAchievementIcon = (name: AchievementDef['iconName'], unlocked: boolean) => {
    const cls = `w-5 h-5 ${unlocked ? 'text-amber-500 dark:text-amber-400' : 'text-slate-400 dark:text-slate-500'}`;
    switch (name) {
      case 'flame':
        return <Flame className={cls} />;
      case 'book':
        return <BookOpen className={cls} />;
      case 'award':
        return <Award className={cls} />;
      case 'target':
        return <Target className={cls} />;
      case 'star':
        return <Star className={cls} />;
      case 'clock':
        return <Clock className={cls} />;
      case 'check':
        return <CheckCircle2 className={cls} />;
      case 'compass':
        return <Compass className={cls} />;
    }
  };

  return (
    <div className="space-y-6 animate-view-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="space-y-1">
          <h1 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-100">
            پیشرفت و دستاوردها
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            تمامی آمارها بر اساس فعالیت واقعی شما در همین دستگاه محاسبه می‌شوند.
          </p>
        </div>

        {/* Weekly / Monthly Segmented Control */}
        <div className="inline-flex p-1 rounded-xl flamingo-surface self-start">
          <button
            type="button"
            onClick={() => setRange('week')}
            className={`px-4 py-2 text-xs font-medium rounded-lg cursor-pointer transition-colors whitespace-nowrap ${
              range === 'week'
                ? 'bg-violet-600 text-white'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            هفتگی (۷ روز)
          </button>
          <button
            type="button"
            onClick={() => setRange('month')}
            className={`px-4 py-2 text-xs font-medium rounded-lg cursor-pointer transition-colors whitespace-nowrap ${
              range === 'month'
                ? 'bg-violet-600 text-white'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            ماهانه (۳۰ روز)
          </button>
        </div>
      </div>

      {/* Top KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        <div className="flamingo-surface rounded-2xl p-4 space-y-1">
          <div className="text-xs text-slate-500 dark:text-slate-400">درصد پاسخ صحیح</div>
          <div className="text-2xl font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
            {totalAnswered > 0 ? formatPercent(overallAccuracy, digits) : '—'}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            از {formatNumber(totalAnswered, digits)} پاسخ ثبت‌شده
          </div>
        </div>

        <div className="flamingo-surface rounded-2xl p-4 space-y-1">
          <div className="text-xs text-slate-500 dark:text-slate-400">زمان کل مطالعه</div>
          <div className="text-xl font-bold tabular-nums text-slate-900 dark:text-slate-100">
            {formatDurationFa(progress.totalMinutes, digits)}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            زنجیره فعلی: {formatNumber(effectiveStreak, digits)} روز
          </div>
        </div>

        <div className="flamingo-surface rounded-2xl p-4 space-y-1">
          <div className="text-xs text-slate-500 dark:text-slate-400">درس‌های تکمیل‌شده</div>
          <div className="text-2xl font-bold tabular-nums text-violet-600 dark:text-violet-400">
            {formatNumber(progress.completedLessonIds.length, digits)}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            از {formatNumber(LESSONS.length, digits)} درس موجود
          </div>
        </div>

        <div className="flamingo-surface rounded-2xl p-4 space-y-1">
          <div className="text-xs text-slate-500 dark:text-slate-400">واژگان تثبیت‌شده</div>
          <div className="text-2xl font-bold tabular-nums text-sky-600 dark:text-sky-400">
            {formatNumber(vocabLearned, digits)}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            سطح فعلی: <span className="ltr-inline font-semibold">{preferences.currentLevel}</span>
          </div>
        </div>
      </div>

      {/* Activity Bar Chart */}
      <section className="flamingo-surface rounded-2xl p-5 md:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              نمودار فعالیت {range === 'week' ? 'هفتگی' : 'ماهانه'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              مجموع امتیاز در این بازه: {formatNumber(totalRangeXp, digits)} XP · خط هدف روزانه:{' '}
              {formatNumber(preferences.dailyGoalXp, digits)} XP
            </p>
          </div>
        </div>

        <div className="relative h-52 pt-4 flex items-end gap-1.5 sm:gap-2.5 overflow-x-auto">
          {/* Goal dashed reference line */}
          <div
            className="absolute inset-x-0 border-t border-dashed border-sky-500/40 pointer-events-none"
            style={{
              bottom: `${Math.min(100, (preferences.dailyGoalXp / maxXp) * 82) + 12}%`,
            }}
          />

          {chartData.map((d, i) => {
            const heightPct = d.xp > 0 ? Math.max(8, (d.xp / maxXp) * 82) : 3;
            const reachedGoal = d.xp >= preferences.dailyGoalXp;
            return (
              <div
                key={d.key}
                className="flex-1 min-w-[14px] h-full flex flex-col justify-end items-center gap-1.5 group"
                title={`${d.key}: ${d.xp} XP`}
              >
                <div className="w-full flex-1 flex items-end justify-center">
                  <div
                    className={`w-full max-w-[36px] rounded-t-lg transition-all duration-300 ${
                      d.xp === 0
                        ? 'bg-slate-200 dark:bg-slate-800/80'
                        : reachedGoal
                          ? 'bg-gradient-to-t from-violet-600 to-sky-400'
                          : 'bg-violet-500/80'
                    }`}
                    style={{ height: `${heightPct}%` }}
                  />
                </div>
                {(range === 'week' || i % 5 === 0 || i === chartData.length - 1) && (
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap">
                    {d.label}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {totalRangeXp === 0 && (
          <p className="text-xs text-center text-slate-500 dark:text-slate-400">
            هنوز فعالیتی در این بازه ثبت نشده است. با تکمیل اولین درس یا مرور واژه، نمودار به‌صورت زنده به‌روزرسانی می‌شود.
          </p>
        )}
      </section>

      {/* Skill Breakdown + Weak Areas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 flamingo-surface rounded-2xl p-5 md:p-6 space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            عملکرد بر اساس مهارت‌ها
          </h2>
          <div className="space-y-4">
            {allCategories.map((cat) => {
              const st = progress.categoryStats[cat];
              const pct = st.total > 0 ? Math.round((st.correct / st.total) * 100) : 0;
              return (
                <div key={cat} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-800 dark:text-slate-200">
                      {CATEGORY_LABELS_FA[cat]}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                      {st.total > 0
                        ? `${formatPercent(pct, digits)} (${formatNumber(st.correct, digits)}/${formatNumber(st.total, digits)})`
                        : 'بدون داده'}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-violet-500 transition-all duration-300"
                      style={{ width: `${st.total > 0 ? pct : 0}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="lg:col-span-5 flamingo-surface rounded-2xl p-5 md:p-6 space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            بخش‌های نیازمند تمرین بیشتر
          </h2>
          {totalAnswered === 0 ? (
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              پس از پاسخ‌گویی به چند تمرین در بخش «تمرین»، نقاط قوت و ضعف شما به‌صورت دقیق اینجا نمایش داده می‌شود.
            </p>
          ) : weakAreas.length === 0 ? (
            <p className="text-xs text-emerald-600 dark:text-emerald-400 leading-relaxed">
              عملکرد عالی! در همه مهارت‌هایی که تاکنون تمرین کرده‌اید دقت شما بالاتر از ۷۵٪ بوده است.
            </p>
          ) : (
            <div className="space-y-3">
              {weakAreas.map((item) => (
                <div
                  key={item.cat}
                  className="p-3.5 rounded-xl flamingo-subtle flex items-center justify-between"
                >
                  <div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {CATEGORY_LABELS_FA[item.cat]}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      بر اساس {formatNumber(item.total, digits)} پاسخ ثبت‌شده
                    </div>
                  </div>
                  <span className="text-sm font-bold tabular-nums text-amber-600 dark:text-amber-400">
                    {formatPercent(item.acc ?? 0, digits)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Achievements & Badges */}
      <section className="flamingo-surface rounded-2xl p-5 md:p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            نشان‌ها و دستاوردها
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {formatNumber(
              ACHIEVEMENTS.filter((a) => a.getValue(progress) >= a.target).length,
              digits,
            )}{' '}
            از {formatNumber(ACHIEVEMENTS.length, digits)} آزادشده
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {ACHIEVEMENTS.map((ach) => {
            const val = ach.getValue(progress);
            const unlocked = val >= ach.target;
            const pct = Math.min(100, Math.round((val / ach.target) * 100));
            return (
              <div
                key={ach.id}
                className={`rounded-2xl p-4 border space-y-2.5 ${
                  unlocked
                    ? 'border-amber-500/40 bg-amber-500/6'
                    : 'border-slate-200 dark:border-[#1f2d47] opacity-80'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl flamingo-subtle flex items-center justify-center">
                    {renderAchievementIcon(ach.iconName, unlocked)}
                  </div>
                  <span
                    className={`text-[11px] font-medium ${
                      unlocked
                        ? 'text-amber-600 dark:text-amber-400'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {unlocked ? 'دریافت‌شده' : 'قفل'}
                  </span>
                </div>
                <div className="space-y-0.5">
                  <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {ach.titleFa}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {ach.descriptionFa}
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${unlocked ? 'bg-amber-500' : 'bg-violet-500'}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                    {formatNumber(Math.min(val, ach.target), digits)} /{' '}
                    {formatNumber(ach.target, digits)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
