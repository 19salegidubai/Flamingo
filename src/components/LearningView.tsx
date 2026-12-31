import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Headphones,
  Lock,
  PenTool,
  Play,
  Square,
  Star,
  Volume2,
  XCircle,
} from 'lucide-react';
import { LESSONS } from '../data/lessons';
import { CEFR_LEVELS, VOCAB_MAP } from '../data/vocabulary';
import {
  AppProgressState,
  CEFRLevel,
  Lesson,
  SkillCategory,
  SRSRating,
  UserPreferences,
} from '../types/flamingo';
import {
  CATEGORY_LABELS_FA,
  formatNumber,
  speakEnglish,
  stopSpeaking,
} from '../utils/format';
import { getMasteryStageFa } from '../utils/srs';

interface LearningViewProps {
  preferences: UserPreferences;
  progress: AppProgressState;
  activeLesson: Lesson | null;
  onSelectLesson: (lesson: Lesson | null) => void;
  onCompleteLesson: (lessonId: string, xpReward: number, durationMin: number) => void;
  onToggleFavorite: (vocabId: string) => void;
  onSubmitSRS: (vocabId: string, rating: SRSRating) => void;
  onRecordAnswer: (
    category: SkillCategory,
    isCorrect: boolean,
    xpEarned?: number,
    minutes?: number,
  ) => void;
  onOpenSubscription: () => void;
}

export function LearningView({
  preferences,
  progress,
  activeLesson,
  onSelectLesson,
  onCompleteLesson,
  onToggleFavorite,
  onSubmitSRS,
  onRecordAnswer,
  onOpenSubscription,
}: LearningViewProps) {
  const [selectedLevel, setSelectedLevel] = useState<CEFRLevel>(preferences.currentLevel);
  const [selectedCategory, setSelectedCategory] = useState<'all' | SkillCategory>('all');

  useEffect(() => {
    return () => stopSpeaking();
  }, [activeLesson?.id]);

  if (activeLesson) {
    return (
      <LessonDetailView
        lesson={activeLesson}
        preferences={preferences}
        progress={progress}
        onBack={() => {
          stopSpeaking();
          onSelectLesson(null);
        }}
        onCompleteLesson={onCompleteLesson}
        onToggleFavorite={onToggleFavorite}
        onSubmitSRS={onSubmitSRS}
        onRecordAnswer={onRecordAnswer}
        onOpenSubscription={onOpenSubscription}
      />
    );
  }

  const { digits } = preferences;
  const levelInfo = CEFR_LEVELS.find((l) => l.id === selectedLevel) ?? CEFR_LEVELS[0];

  const filteredLessons = LESSONS.filter((lesson) => {
    const matchLevel = lesson.level === selectedLevel;
    const matchCat = selectedCategory === 'all' || lesson.category === selectedCategory;
    return matchLevel && matchCat;
  });

  const levelLessons = LESSONS.filter((l) => l.level === selectedLevel);
  const completedInLevel = levelLessons.filter((l) =>
    progress.completedLessonIds.includes(l.id),
  ).length;

  const categories: { id: 'all' | SkillCategory; label: string }[] = [
    { id: 'all', label: 'همه' },
    { id: 'vocabulary', label: 'واژگان' },
    { id: 'grammar', label: 'گرامر' },
    { id: 'listening', label: 'شنیدن' },
    { id: 'reading', label: 'خواندن' },
    { id: 'writing', label: 'نوشتن' },
  ];

  const getCategoryIcon = (cat: SkillCategory) => {
    switch (cat) {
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
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-100">
          مسیر آموزشی CEFR
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          دوره‌های ساختاریافته از سطح مبتدی (A1) تا تسلط کامل (C2) با محتوای کاملاً آفلاین.
        </p>
      </div>

      {/* CEFR Level Selector */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
        {CEFR_LEVELS.map((lvl) => {
          const active = selectedLevel === lvl.id;
          return (
            <button
              key={lvl.id}
              type="button"
              onClick={() => {
                setSelectedLevel(lvl.id);
                setSelectedCategory('all');
              }}
              className={`min-h-[60px] rounded-2xl p-2.5 text-center transition-colors cursor-pointer border ${
                active
                  ? 'bg-violet-600 text-white border-violet-500'
                  : 'flamingo-surface text-slate-800 dark:text-slate-200 hover:border-violet-400/50'
              }`}
            >
              <div className="text-sm font-bold font-en flex items-center justify-center gap-1">
                <span>{lvl.id}</span>
                {lvl.tier === 'pro' && (
                  <Lock
                    className={`w-3 h-3 ${active ? 'text-violet-100' : 'text-amber-500'}`}
                  />
                )}
              </div>
              <div
                className={`text-[11px] mt-0.5 truncate ${
                  active ? 'text-violet-100' : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {lvl.titleFa}
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Level Summary */}
      <div className="flamingo-surface rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="ltr-inline font-semibold text-violet-600 dark:text-violet-400">
              {levelInfo.id} · {levelInfo.subtitleEn}
            </span>
            <span aria-hidden="true">·</span>
            <span>{levelInfo.tier === 'free' ? 'دسترسی رایگان' : 'نسخه حرفه‌ای (Pro)'}</span>
          </div>
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            سطح {levelInfo.titleFa}
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            {levelInfo.descriptionFa}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {levelInfo.tier === 'pro' ? (
            <button
              type="button"
              onClick={onOpenSubscription}
              className="min-h-[42px] px-4 py-2 rounded-xl text-xs font-semibold border border-amber-500/40 text-amber-700 dark:text-amber-300 bg-amber-500/10 hover:bg-amber-500/15 cursor-pointer whitespace-nowrap"
            >
              آشنایی با نسخه Pro
            </button>
          ) : (
            <div className="text-xs text-slate-600 dark:text-slate-400 tabular-nums whitespace-nowrap">
              تکمیل‌شده: {formatNumber(completedInLevel, digits)} از{' '}
              {formatNumber(levelLessons.length, digits)} درس
            </div>
          )}
        </div>
      </div>

      {/* Category Filter Bar (Interactive segmented buttons) */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {categories.map((cat) => {
          const active = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`min-h-[40px] px-4 py-2 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                active
                  ? 'bg-slate-900 text-white dark:bg-violet-600 dark:text-white'
                  : 'flamingo-surface text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Lesson List */}
      {filteredLessons.length === 0 ? (
        <div className="flamingo-surface rounded-2xl p-8 text-center space-y-2">
          <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
            در این مهارت فعلاً درسی برای سطح {selectedLevel} نمایش داده نمی‌شود.
          </p>
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className="text-xs font-medium text-violet-600 dark:text-violet-400 hover:underline cursor-pointer"
          >
            نمایش همه درس‌های سطح {selectedLevel}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredLessons.map((lesson) => {
            const done = progress.completedLessonIds.includes(lesson.id);
            const isPro = lesson.tier === 'pro';
            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => onSelectLesson(lesson)}
                className="flamingo-surface rounded-2xl p-5 text-right flex flex-col justify-between gap-4 hover:border-violet-400/60 dark:hover:border-violet-500/50 transition-colors cursor-pointer"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="truncate">{lesson.chapterFa}</span>
                    {done ? (
                      <span className="text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-1 shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        تکمیل‌شده
                      </span>
                    ) : isPro ? (
                      <span className="text-amber-600 dark:text-amber-400 inline-flex items-center gap-1 shrink-0">
                        <Lock className="w-3.5 h-3.5" />
                        Pro
                      </span>
                    ) : (
                      <span className="text-sky-600 dark:text-sky-400 shrink-0">رایگان</span>
                    )}
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl flamingo-subtle flex items-center justify-center shrink-0 mt-0.5">
                      {getCategoryIcon(lesson.category)}
                    </div>
                    <div className="min-w-0 space-y-0.5">
                      <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 leading-snug">
                        {lesson.titleFa}
                      </h3>
                      <div className="text-xs font-en text-slate-500 dark:text-slate-400 text-right">
                        {lesson.titleEn}
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {lesson.summaryFa}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200 dark:border-[#1f2d47] flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <div className="flex items-center gap-2">
                    <span>{CATEGORY_LABELS_FA[lesson.category]}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{formatNumber(lesson.durationMin, digits)} دقیقه</span>
                  </div>
                  <span className="font-semibold text-violet-600 dark:text-violet-400 tabular-nums">
                    +{formatNumber(lesson.xpReward, digits)} XP
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

interface LessonDetailViewProps {
  lesson: Lesson;
  preferences: UserPreferences;
  progress: AppProgressState;
  onBack: () => void;
  onCompleteLesson: (lessonId: string, xpReward: number, durationMin: number) => void;
  onToggleFavorite: (vocabId: string) => void;
  onSubmitSRS: (vocabId: string, rating: SRSRating) => void;
  onRecordAnswer: (
    category: SkillCategory,
    isCorrect: boolean,
    xpEarned?: number,
    minutes?: number,
  ) => void;
  onOpenSubscription: () => void;
}

function LessonDetailView({
  lesson,
  preferences,
  progress,
  onBack,
  onCompleteLesson,
  onToggleFavorite,
  onSubmitSRS,
  onRecordAnswer,
  onOpenSubscription,
}: LessonDetailViewProps) {
  const { digits } = preferences;
  const [showTranslation, setShowTranslation] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [writingDraft, setWritingDraft] = useState('');
  const [showModelAnswer, setShowModelAnswer] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [lessonSaved, setLessonSaved] = useState(false);

  const alreadyCompleted = progress.completedLessonIds.includes(lesson.id);

  // Modular Pro gate for preview transparency (no fake purchases)
  if (lesson.tier === 'pro') {
    return (
      <div className="space-y-6 animate-view-in max-w-2xl">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-violet-600 dark:hover:text-violet-400 min-h-[44px] cursor-pointer"
        >
          <ArrowRight className="w-4 h-4" />
          <span>بازگشت به فهرست درس‌ها</span>
        </button>

        <div className="flamingo-surface rounded-3xl p-6 md:p-8 space-y-5">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/15 text-amber-500 flex items-center justify-center">
            <Lock className="w-6 h-6" />
          </div>
          <div className="space-y-2">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              <span className="ltr-inline font-semibold">{lesson.level}</span> ·{' '}
              {CATEGORY_LABELS_FA[lesson.category]} · نسخه حرفه‌ای (Pro)
            </div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              {lesson.titleFa}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {lesson.summaryFa}
            </p>
          </div>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed p-4 rounded-2xl flamingo-subtle">
            این درس در بسته حرفه‌ای فلامینگو (Pro) قرار دارد. معماری اشتراک به‌صورت ماژولار طراحی شده است تا پس از اتصال درگاه پرداخت، بدون تغییر در ساختار برنامه فعال شود.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onOpenSubscription}
              className="flamingo-cta min-h-[46px] px-6 py-2.5 rounded-2xl text-sm font-semibold cursor-pointer"
            >
              مقایسه نسخه رایگان و Pro
            </button>
            <button
              type="button"
              onClick={onBack}
              className="min-h-[46px] px-5 py-2.5 rounded-2xl text-sm font-medium flamingo-subtle text-slate-800 dark:text-slate-200 cursor-pointer"
            >
              انتخاب درس رایگان
            </button>
          </div>
        </div>
      </div>
    );
  }

  const playAudio = (text: string, rate = 0.9) => {
    setIsPlaying(true);
    speakEnglish(text, rate, () => setIsPlaying(false));
  };

  const handleSelectQuiz = (questionId: string, optionIdx: number, correctIdx: number) => {
    if (selectedAnswers[questionId] !== undefined) return;
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
    const correct = optionIdx === correctIdx;
    onRecordAnswer(lesson.category, correct, correct ? 5 : 1, 0.4);
  };

  const allQuizAnswered =
    lesson.quiz.length === 0 ||
    lesson.quiz.every((q) => selectedAnswers[q.id] !== undefined);

  const handleFinishLesson = () => {
    onCompleteLesson(lesson.id, lesson.xpReward, lesson.durationMin);
    setLessonSaved(true);
  };

  return (
    <div className="space-y-6 animate-view-in max-w-4xl">
      {/* Top Back Bar */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-violet-600 dark:hover:text-violet-400 min-h-[44px] cursor-pointer"
        >
          <ArrowRight className="w-4 h-4" />
          <span>بازگشت به دوره‌ها</span>
        </button>

        <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
          <span className="ltr-inline font-semibold">{lesson.level}</span> ·{' '}
          {CATEGORY_LABELS_FA[lesson.category]} · +{formatNumber(lesson.xpReward, digits)} XP
        </span>
      </div>

      {/* Lesson Header */}
      <header className="flamingo-surface rounded-2xl p-6 space-y-2">
        <div className="text-xs text-slate-500 dark:text-slate-400">{lesson.chapterFa}</div>
        <h1 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-100">
          {lesson.titleFa}
        </h1>
        <div className="text-sm font-en text-violet-600 dark:text-violet-400 text-right">
          {lesson.titleEn}
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed pt-1">
          {lesson.summaryFa}
        </p>
      </header>

      {/* VOCABULARY SECTION */}
      {lesson.vocabIds && lesson.vocabIds.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            واژگان این درس
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {lesson.vocabIds.map((vid) => {
              const item = VOCAB_MAP[vid];
              if (!item) return null;
              const isFav = progress.favoriteVocabIds.includes(vid);
              const mastery = getMasteryStageFa(progress.srsCards[vid]);

              return (
                <div key={vid} className="flamingo-surface rounded-2xl p-5 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-xl font-bold font-en text-slate-900 dark:text-white text-right">
                        {item.word}
                      </div>
                      <div className="text-xs font-en text-slate-500 dark:text-slate-400 text-right">
                        {item.phonetic} · {item.partOfSpeech}
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => speakEnglish(item.word)}
                        className="min-w-[40px] min-h-[40px] rounded-xl flamingo-subtle flex items-center justify-center text-sky-600 dark:text-sky-400 hover:bg-sky-500/15 cursor-pointer"
                        aria-label={`تلفظ ${item.word}`}
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleFavorite(vid)}
                        className={`min-w-[40px] min-h-[40px] rounded-xl flamingo-subtle flex items-center justify-center cursor-pointer ${
                          isFav
                            ? 'text-amber-500'
                            : 'text-slate-400 hover:text-amber-500'
                        }`}
                        aria-label={isFav ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'}
                      >
                        <Star className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                  </div>

                  <div className="text-base font-semibold text-violet-600 dark:text-violet-400">
                    {item.translationFa}
                  </div>

                  <div className="p-3 rounded-xl flamingo-subtle space-y-1">
                    <p className="text-xs font-en text-slate-800 dark:text-slate-200 text-right leading-relaxed">
                      {item.exampleEn}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {item.exampleFa}
                    </p>
                  </div>

                  {(item.synonyms?.length || item.antonyms?.length) && (
                    <div className="text-xs text-slate-500 dark:text-slate-400 space-y-1">
                      {item.synonyms?.length ? (
                        <div>
                          مترادف:{' '}
                          <span className="font-en text-slate-700 dark:text-slate-300">
                            {item.synonyms.join(', ')}
                          </span>
                        </div>
                      ) : null}
                      {item.antonyms?.length ? (
                        <div>
                          متضاد:{' '}
                          <span className="font-en text-slate-700 dark:text-slate-300">
                            {item.antonyms.join(', ')}
                          </span>
                        </div>
                      ) : null}
                    </div>
                  )}

                  <div className="pt-2 border-t border-slate-200 dark:border-[#1f2d47] flex items-center justify-between gap-2 text-xs">
                    <span className="text-slate-500 dark:text-slate-400">
                      وضعیت: {mastery.label}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSubmitSRS(vid, 'good')}
                      className="text-violet-600 dark:text-violet-400 font-medium hover:underline cursor-pointer"
                    >
                      ثبت در مرور هوشمند
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* GRAMMAR SECTION */}
      {lesson.grammarSections && lesson.grammarSections.length > 0 && (
        <section className="space-y-4">
          {lesson.grammarSections.map((sec, idx) => (
            <div key={idx} className="flamingo-surface rounded-2xl p-6 space-y-4">
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {sec.titleFa}
              </h2>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {sec.explanationFa}
              </p>
              {sec.formula && (
                <div className="p-3.5 rounded-xl flamingo-subtle font-en text-xs md:text-sm font-semibold text-violet-700 dark:text-violet-300 text-right">
                  {sec.formula}
                </div>
              )}
              <div className="space-y-2.5">
                {sec.examples.map((ex, eIdx) => (
                  <div
                    key={eIdx}
                    className="p-3.5 rounded-xl border border-slate-200 dark:border-[#1f2d47] flex items-start justify-between gap-3"
                  >
                    <div className="space-y-1 flex-1 min-w-0">
                      <p className="text-sm font-en font-medium text-slate-900 dark:text-slate-100 text-right">
                        {ex.en}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-400">{ex.fa}</p>
                      {ex.noteFa && (
                        <p className="text-[11px] text-sky-600 dark:text-sky-400">{ex.noteFa}</p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => speakEnglish(ex.en)}
                      className="min-w-[38px] min-h-[38px] rounded-xl flamingo-subtle flex items-center justify-center text-sky-600 dark:text-sky-400 cursor-pointer shrink-0"
                      aria-label="پخش تلفظ مثال"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>
      )}

      {/* LISTENING SECTION */}
      {lesson.listeningScriptEn && (
        <section className="flamingo-surface rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              {lesson.listeningTitleFa ?? 'پخش فایل صوتی'}
            </h2>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              تلفظ محلی مرورگر (آفلاین)
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => playAudio(lesson.listeningScriptEn!, 0.92)}
              className="flamingo-cta min-h-[46px] px-5 py-2.5 rounded-2xl text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>پخش با سرعت عادی</span>
            </button>
            <button
              type="button"
              onClick={() => playAudio(lesson.listeningScriptEn!, 0.68)}
              className="min-h-[46px] px-5 py-2.5 rounded-2xl text-sm font-medium flamingo-subtle text-slate-800 dark:text-slate-200 inline-flex items-center gap-2 cursor-pointer"
            >
              <Headphones className="w-4 h-4 text-sky-500" />
              <span>پخش آهسته</span>
            </button>
            {isPlaying && (
              <button
                type="button"
                onClick={() => {
                  stopSpeaking();
                  setIsPlaying(false);
                }}
                className="min-h-[46px] px-4 py-2.5 rounded-2xl text-sm font-medium border border-rose-500/40 text-rose-600 dark:text-rose-400 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Square className="w-3.5 h-3.5 fill-current" />
                <span>توقف</span>
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setShowTranscript((s) => !s)}
            className="text-xs font-medium text-violet-600 dark:text-violet-400 hover:underline cursor-pointer"
          >
            {showTranscript ? 'مخفی کردن متن مکالمه' : 'نمایش متن انگلیسی مکالمه'}
          </button>

          {showTranscript && (
            <p className="p-4 rounded-xl flamingo-subtle font-en text-sm text-slate-800 dark:text-slate-200 leading-relaxed text-right">
              {lesson.listeningScriptEn}
            </p>
          )}
        </section>
      )}

      {/* READING SECTION */}
      {lesson.readingPassageEn && (
        <section className="flamingo-surface rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">متن خواندنی</h2>
            <button
              type="button"
              onClick={() => speakEnglish(lesson.readingPassageEn!, 0.88)}
              className="text-xs font-medium text-sky-600 dark:text-sky-400 inline-flex items-center gap-1.5 cursor-pointer min-h-[36px]"
            >
              <Volume2 className="w-4 h-4" />
              <span>شنیدن متن</span>
            </button>
          </div>
          <p className="font-en text-base text-slate-900 dark:text-slate-100 leading-loose text-right">
            {lesson.readingPassageEn}
          </p>
          {lesson.readingTranslationFa && (
            <div className="pt-2 border-t border-slate-200 dark:border-[#1f2d47] space-y-2">
              <button
                type="button"
                onClick={() => setShowTranslation((s) => !s)}
                className="text-xs font-medium text-violet-600 dark:text-violet-400 hover:underline cursor-pointer"
              >
                {showTranslation ? 'مخفی کردن ترجمه فارسی' : 'نمایش ترجمه فارسی'}
              </button>
              {showTranslation && (
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {lesson.readingTranslationFa}
                </p>
              )}
            </div>
          )}
        </section>
      )}

      {/* WRITING SECTION */}
      {lesson.writingPromptFa && (
        <section className="flamingo-surface rounded-2xl p-6 space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            تمرین نوشتاری هدایت‌شده
          </h2>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {lesson.writingPromptFa}
          </p>

          {lesson.writingWordBank && (
            <div className="space-y-2">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                برای افزودن سریع به متن خود روی عبارت‌ها بزنید:
              </div>
              <div className="flex flex-wrap gap-2" dir="ltr">
                {lesson.writingWordBank.map((token) => (
                  <button
                    key={token}
                    type="button"
                    onClick={() =>
                      setWritingDraft((prev) =>
                        prev ? `${prev.trim()} ${token}` : token,
                      )
                    }
                    className="font-en text-xs px-3 py-2 rounded-xl flamingo-subtle hover:bg-violet-500/15 text-slate-800 dark:text-slate-200 cursor-pointer min-h-[36px]"
                  >
                    + {token}
                  </button>
                ))}
              </div>
            </div>
          )}

          <textarea
            dir="ltr"
            value={writingDraft}
            onChange={(e) => setWritingDraft(e.target.value)}
            rows={4}
            placeholder="Write your English sentences here..."
            className="w-full rounded-2xl border border-slate-300 dark:border-[#2a3b5c] bg-white dark:bg-[#080d1a] p-4 text-sm font-en text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-violet-500"
          />

          {lesson.writingChecklistFa && (
            <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
              {lesson.writingChecklistFa.map((item, i) => (
                <li key={i} className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-violet-500 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          {lesson.writingModelAnswerEn && (
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setShowModelAnswer((s) => !s)}
                className="text-xs font-medium text-violet-600 dark:text-violet-400 hover:underline cursor-pointer"
              >
                {showModelAnswer ? 'مخفی کردن پاسخ نمونه' : 'مقایسه با پاسخ نمونه'}
              </button>
              {showModelAnswer && (
                <p className="mt-2 p-4 rounded-xl flamingo-subtle font-en text-sm text-slate-800 dark:text-slate-200 text-right leading-relaxed">
                  {lesson.writingModelAnswerEn}
                </p>
              )}
            </div>
          )}
        </section>
      )}

      {/* INLINE LESSON QUIZ */}
      {lesson.quiz.length > 0 && (
        <section className="flamingo-surface rounded-2xl p-6 space-y-5">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            ارزیابی سریع درس
          </h2>

          <div className="space-y-6">
            {lesson.quiz.map((q, qIdx) => {
              const chosen = selectedAnswers[q.id];
              const answered = chosen !== undefined;
              const isCorrect = chosen === q.correctIndex;

              return (
                <div key={q.id} className="space-y-3">
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {formatNumber(qIdx + 1, digits)}. {q.promptFa}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt, optIdx) => {
                      let stateClass =
                        'border-slate-200 dark:border-[#1f2d47] hover:border-violet-400/60 text-slate-800 dark:text-slate-200';
                      if (answered) {
                        if (optIdx === q.correctIndex) {
                          stateClass =
                            'border-emerald-500 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 font-semibold';
                        } else if (optIdx === chosen && !isCorrect) {
                          stateClass =
                            'border-rose-500 bg-rose-500/12 text-rose-700 dark:text-rose-300';
                        } else {
                          stateClass =
                            'border-slate-200 dark:border-[#1f2d47] text-slate-400 dark:text-slate-500';
                        }
                      }
                      return (
                        <button
                          key={optIdx}
                          type="button"
                          disabled={answered}
                          onClick={() => handleSelectQuiz(q.id, optIdx, q.correctIndex)}
                          className={`min-h-[48px] px-4 py-3 rounded-xl border text-sm text-right transition-colors cursor-pointer disabled:cursor-default ${stateClass}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <div
                      className={`p-3 rounded-xl text-xs leading-relaxed flex items-start gap-2 ${
                        isCorrect
                          ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                          : 'bg-rose-500/10 text-rose-700 dark:text-rose-300'
                      }`}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      )}
                      <span>
                        <strong>{isCorrect ? 'پاسخ صحیح!' : 'پاسخ نادرست.'}</strong>{' '}
                        {q.explanationFa}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Complete Lesson Action */}
      <div className="flamingo-surface rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="text-sm text-slate-700 dark:text-slate-300">
          {lessonSaved
            ? 'این درس با موفقیت در پیشرفت شما ثبت شد.'
            : alreadyCompleted
              ? 'شما قبلاً این درس را کامل کرده‌اید؛ می‌توانید دوباره مرور کنید.'
              : allQuizAnswered
                ? 'ارزیابی درس تمام شد؛ برای دریافت امتیاز درس را ثبت کنید.'
                : 'پس از مطالعه و پاسخ به سوالات، دکمه تکمیل درس را بزنید.'}
        </div>
        <button
          type="button"
          onClick={handleFinishLesson}
          className="flamingo-cta min-h-[48px] px-6 py-2.5 rounded-2xl text-sm font-semibold cursor-pointer whitespace-nowrap shrink-0"
        >
          {lessonSaved
            ? 'امتیاز ثبت شد'
            : alreadyCompleted
              ? 'ثبت مرور دوباره'
              : `تکمیل درس (+${formatNumber(lesson.xpReward, digits)} XP)`}
        </button>
      </div>
    </div>
  );
}
