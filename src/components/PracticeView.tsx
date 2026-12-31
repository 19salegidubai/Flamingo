import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  Clock,
  Headphones,
  Layers,
  ListChecks,
  Puzzle,
  RotateCcw,
  Star,
  Target,
  TextCursorInput,
  Volume2,
  XCircle,
} from 'lucide-react';
import { PLACEMENT_QUESTIONS, PRACTICE_QUESTIONS } from '../data/assessments';
import { VOCABULARY_ITEMS } from '../data/vocabulary';
import {
  AppProgressState,
  CEFRLevel,
  ExerciseMode,
  PlacementResult,
  SkillCategory,
  SRSRating,
  UserPreferences,
} from '../types/flamingo';
import {
  CATEGORY_LABELS_FA,
  formatNumber,
  formatPercent,
  normalizeSentence,
  speakEnglish,
  stopSpeaking,
} from '../utils/format';
import { isDueForReview, previewNextIntervalFa } from '../utils/srs';

interface PracticeViewProps {
  preferences: UserPreferences;
  progress: AppProgressState;
  activeMode: ExerciseMode | null;
  onSelectMode: (mode: ExerciseMode | null) => void;
  onRecordAnswer: (
    category: SkillCategory,
    isCorrect: boolean,
    xpEarned?: number,
    minutes?: number,
  ) => void;
  onSubmitSRS: (vocabId: string, rating: SRSRating) => void;
  onToggleFavorite: (vocabId: string) => void;
  onSavePlacement: (result: PlacementResult) => void;
  onRecordTimedBest: (score: number) => void;
}

export function PracticeView({
  preferences,
  progress,
  activeMode,
  onSelectMode,
  onRecordAnswer,
  onSubmitSRS,
  onToggleFavorite,
  onSavePlacement,
  onRecordTimedBest,
}: PracticeViewProps) {
  useEffect(() => {
    return () => stopSpeaking();
  }, [activeMode]);

  const { digits } = preferences;
  const dueCount = VOCABULARY_ITEMS.filter((v) =>
    isDueForReview(progress.srsCards[v.id]),
  ).length;

  if (activeMode === 'srs') {
    return (
      <SRSReviewSession
        preferences={preferences}
        progress={progress}
        onBack={() => onSelectMode(null)}
        onSubmitSRS={onSubmitSRS}
        onToggleFavorite={onToggleFavorite}
      />
    );
  }

  if (activeMode === 'placement') {
    return (
      <PlacementTestSession
        preferences={preferences}
        onBack={() => onSelectMode(null)}
        onComplete={onSavePlacement}
      />
    );
  }

  if (activeMode === 'matching') {
    return (
      <MatchingSession
        preferences={preferences}
        onBack={() => onSelectMode(null)}
        onRecordAnswer={onRecordAnswer}
      />
    );
  }

  if (activeMode === 'timed-quiz') {
    return (
      <TimedQuizSession
        preferences={preferences}
        bestScore={progress.timedBestScore}
        onBack={() => onSelectMode(null)}
        onRecordAnswer={onRecordAnswer}
        onSaveBest={onRecordTimedBest}
      />
    );
  }

  if (activeMode) {
    return (
      <StandardExerciseSession
        mode={activeMode}
        preferences={preferences}
        onBack={() => onSelectMode(null)}
        onRecordAnswer={onRecordAnswer}
      />
    );
  }

  const practiceCards: {
    mode: ExerciseMode;
    title: string;
    desc: string;
    meta: string;
    icon: React.ReactNode;
    accent?: boolean;
  }[] = [
    {
      mode: 'srs',
      title: 'مرور هوشمند واژگان (SM-2)',
      desc: 'بازنگری فاصله‌دار بر اساس کیفیت یادآوری شما برای تثبیت ماندگار در حافظه بلندمدت.',
      meta: `${formatNumber(dueCount, digits)} کارت آماده مرور`,
      icon: <Brain className="w-5 h-5 text-violet-500 dark:text-violet-400" />,
      accent: true,
    },
    {
      mode: 'placement',
      title: 'آزمون تعیین سطح CEFR',
      desc: '۱۵ سوال درجه‌بندی‌شده از A1 تا C2 برای تشخیص دقیق سطح فعلی و ارائه گزارش عملکرد.',
      meta: progress.placementResult
        ? `آخرین نتیجه: ${progress.placementResult.level}`
        : 'حدود ۵ دقیقه',
      icon: <Target className="w-5 h-5 text-sky-500 dark:text-sky-400" />,
    },
    {
      mode: 'multiple-choice',
      title: 'سوالات چندگزینه‌ای',
      desc: 'تمرین سریع واژگان و گرامر با بازخورد فوری و توضیح فارسی.',
      meta: 'امتیاز فوری XP',
      icon: <ListChecks className="w-5 h-5 text-emerald-500 dark:text-emerald-400" />,
    },
    {
      mode: 'matching',
      title: 'تطبیق واژگان',
      desc: 'جفت کردن واژه‌های انگلیسی با معادل فارسی دقیق آن‌ها.',
      meta: 'تمرین حافظه دیداری',
      icon: <Layers className="w-5 h-5 text-amber-500 dark:text-amber-400" />,
    },
    {
      mode: 'sentence-builder',
      title: 'جمله‌سازی',
      desc: 'چیدمان درست واژه‌ها برای ساختن جملات استاندارد انگلیسی.',
      meta: 'تقویت نوشتار و ترتیب واژگان',
      icon: <Puzzle className="w-5 h-5 text-rose-500 dark:text-rose-400" />,
    },
    {
      mode: 'fill-blank',
      title: 'پر کردن جای خالی',
      desc: 'انتخاب فعل، حرف تعریف یا حرف اضافه دقیق در متن جمله.',
      meta: 'دقت گرامری',
      icon: <TextCursorInput className="w-5 h-5 text-indigo-500 dark:text-indigo-400" />,
    },
    {
      mode: 'correct-sentence',
      title: 'انتخاب جمله صحیح',
      desc: 'تشخیص ساختار درست در میان گزینه‌های نزدیک و خطاهای رایج.',
      meta: 'تسلط بر ساختار',
      icon: <CheckCircle2 className="w-5 h-5 text-teal-500 dark:text-teal-400" />,
    },
    {
      mode: 'listening',
      title: 'درک شنیداری',
      desc: 'گوش دادن به تلفظ انگلیسی و انتخاب معنای دقیق یا جزئیات کلیدی.',
      meta: 'پخش صوتی آفلاین',
      icon: <Headphones className="w-5 h-5 text-sky-500 dark:text-sky-400" />,
    },
    {
      mode: 'timed-quiz',
      title: 'آزمون زمان‌دار (۶۰ ثانیه)',
      desc: 'پاسخ‌گویی سریع به سوالات برای سنجش سرعت بازیابی واژگان.',
      meta: `بهترین رکورد: ${formatNumber(progress.timedBestScore, digits)}`,
      icon: <Clock className="w-5 h-5 text-amber-500 dark:text-amber-400" />,
    },
  ];

  return (
    <div className="space-y-6 animate-view-in">
      <div className="space-y-1">
        <h1 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-100">
          مرکز تمرین و ارزیابی
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          با تمرین‌های متنوع، بازخورد فوری و الگوریتم مرور فاصله‌دار یادگیری خود را تثبیت کنید.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {practiceCards.map((card) => (
          <button
            key={card.mode}
            type="button"
            onClick={() => onSelectMode(card.mode)}
            className={`rounded-2xl p-5 text-right flex flex-col justify-between gap-4 transition-colors cursor-pointer ${
              card.accent
                ? 'bg-gradient-to-bl from-violet-600/18 via-violet-500/8 to-transparent border border-violet-500/40 hover:border-violet-400'
                : 'flamingo-surface hover:border-violet-400/60 dark:hover:border-violet-500/50'
            }`}
          >
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-xl flamingo-subtle flex items-center justify-center">
                {card.icon}
              </div>
              <div className="space-y-1">
                <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  {card.title}
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {card.desc}
                </p>
              </div>
            </div>
            <div className="pt-3 border-t border-slate-200 dark:border-[#1f2d47] text-xs font-medium text-violet-600 dark:text-violet-400 tabular-nums">
              {card.meta}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ================= 1. SM-2 SPACED REPETITION SESSION =================
function SRSReviewSession({
  preferences,
  progress,
  onBack,
  onSubmitSRS,
  onToggleFavorite,
}: {
  preferences: UserPreferences;
  progress: AppProgressState;
  onBack: () => void;
  onSubmitSRS: (vocabId: string, rating: SRSRating) => void;
  onToggleFavorite: (vocabId: string) => void;
}) {
  const { digits } = preferences;
  const queue = useMemo(() => {
    const due = VOCABULARY_ITEMS.filter((v) => isDueForReview(progress.srsCards[v.id]));
    return (due.length > 0 ? due : VOCABULARY_ITEMS).slice(0, 10);
    // Freeze queue for the session so cards don't jump mid-review
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [reviewedCount, setReviewedCount] = useState(0);

  const done = index >= queue.length;
  const current = queue[index];

  const handleRate = (rating: SRSRating) => {
    if (!current) return;
    onSubmitSRS(current.id, rating);
    setReviewedCount((c) => c + 1);
    setRevealed(false);
    setIndex((i) => i + 1);
  };

  return (
    <div className="space-y-6 animate-view-in max-w-2xl mx-auto">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-violet-500 min-h-[44px] cursor-pointer"
        >
          <ArrowRight className="w-4 h-4" />
          <span>بازگشت به تمرین‌ها</span>
        </button>
        {!done && (
          <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            کارت {formatNumber(index + 1, digits)} از {formatNumber(queue.length, digits)}
          </span>
        )}
      </div>

      {done ? (
        <div className="flamingo-surface rounded-3xl p-8 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 text-emerald-500 mx-auto flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
            مرور هوشمند امروز تکمیل شد
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 tabular-nums">
            {formatNumber(reviewedCount, digits)} واژه بررسی شد و زمان مرور بعدی هر واژه به‌صورت محلی تنظیم گردید.
          </p>
          <button
            type="button"
            onClick={onBack}
            className="flamingo-cta min-h-[46px] px-6 py-2.5 rounded-2xl text-sm font-semibold cursor-pointer"
          >
            بازگشت به مرکز تمرین
          </button>
        </div>
      ) : (
        <div className="flamingo-surface rounded-3xl p-6 md:p-8 space-y-6">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>
              <span className="ltr-inline font-semibold">{current.level}</span> · {current.topicFa}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => speakEnglish(current.word)}
                className="min-w-[40px] min-h-[40px] rounded-xl flamingo-subtle flex items-center justify-center text-sky-500 cursor-pointer"
                aria-label="پخش تلفظ"
              >
                <Volume2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onToggleFavorite(current.id)}
                className={`min-w-[40px] min-h-[40px] rounded-xl flamingo-subtle flex items-center justify-center cursor-pointer ${
                  progress.favoriteVocabIds.includes(current.id)
                    ? 'text-amber-500'
                    : 'text-slate-400'
                }`}
                aria-label="نشان کردن واژه"
              >
                <Star
                  className={`w-4 h-4 ${
                    progress.favoriteVocabIds.includes(current.id) ? 'fill-current' : ''
                  }`}
                />
              </button>
            </div>
          </div>

          <div className="text-center py-4 space-y-2">
            <div className="text-3xl md:text-4xl font-bold font-en text-slate-900 dark:text-white">
              {current.word}
            </div>
            <div className="text-sm font-en text-slate-500 dark:text-slate-400">
              {current.phonetic} · {current.partOfSpeech}
            </div>
          </div>

          {!revealed ? (
            <button
              type="button"
              onClick={() => setRevealed(true)}
              className="w-full flamingo-cta min-h-[50px] rounded-2xl text-sm font-semibold cursor-pointer"
            >
              نمایش معنی و مثال
            </button>
          ) : (
            <div className="space-y-5 animate-view-in">
              <div className="p-4 rounded-2xl flamingo-subtle space-y-2 text-center">
                <div className="text-xl font-bold text-violet-600 dark:text-violet-400">
                  {current.translationFa}
                </div>
                <p className="text-sm font-en text-slate-800 dark:text-slate-200 pt-1">
                  {current.exampleEn}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400">{current.exampleFa}</p>
              </div>

              <div className="space-y-2">
                <div className="text-xs text-center text-slate-500 dark:text-slate-400">
                  چقدر راحت این واژه را به یاد آوردی؟
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(
                    [
                      { key: 'again', label: 'دوباره', tone: 'border-rose-500/40 text-rose-600 dark:text-rose-400 hover:bg-rose-500/10' },
                      { key: 'hard', label: 'سخت', tone: 'border-amber-500/40 text-amber-600 dark:text-amber-400 hover:bg-amber-500/10' },
                      { key: 'good', label: 'خوب', tone: 'border-sky-500/40 text-sky-600 dark:text-sky-400 hover:bg-sky-500/10' },
                      { key: 'easy', label: 'آسان', tone: 'border-emerald-500/40 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/10' },
                    ] as const
                  ).map((btn) => (
                    <button
                      key={btn.key}
                      type="button"
                      onClick={() => handleRate(btn.key)}
                      className={`min-h-[54px] rounded-xl border px-3 py-2 text-center cursor-pointer transition-colors ${btn.tone}`}
                    >
                      <div className="text-sm font-semibold">{btn.label}</div>
                      <div className="text-[11px] opacity-80 tabular-nums">
                        {formatNumber(
                          previewNextIntervalFa(progress.srsCards[current.id], btn.key),
                          digits,
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ================= 2. STANDARD INTERACTIVE EXERCISES =================
function StandardExerciseSession({
  mode,
  preferences,
  onBack,
  onRecordAnswer,
}: {
  mode: Exclude<ExerciseMode, 'placement' | 'srs' | 'matching' | 'timed-quiz'>;
  preferences: UserPreferences;
  onBack: () => void;
  onRecordAnswer: (
    category: SkillCategory,
    isCorrect: boolean,
    xpEarned?: number,
    minutes?: number,
  ) => void;
}) {
  const { digits } = preferences;
  const questions = useMemo(
    () => PRACTICE_QUESTIONS.filter((q) => q.mode === mode),
    [mode],
  );

  const [idx, setIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [builtTokens, setBuiltTokens] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [score, setScore] = useState(0);

  const finished = idx >= questions.length;
  const q = questions[idx];

  const handleSelectOption = (optionIdx: number) => {
    if (checked || !q) return;
    const correct = optionIdx === q.correctOptionIndex;
    setSelectedIdx(optionIdx);
    setChecked(true);
    setIsCorrect(correct);
    if (correct) setScore((s) => s + 1);
    onRecordAnswer(q.category, correct, correct ? 10 : 2, 0.5);
  };

  const handleCheckSentence = () => {
    if (!q || !q.wordTokens || !q.targetSentenceEn || checked) return;
    const userSentence = builtTokens.map((i) => q.wordTokens![i]).join(' ');
    const correct =
      normalizeSentence(userSentence) === normalizeSentence(q.targetSentenceEn);
    setChecked(true);
    setIsCorrect(correct);
    if (correct) setScore((s) => s + 1);
    onRecordAnswer(q.category, correct, correct ? 12 : 2, 0.7);
  };

  const handleNext = () => {
    setIdx((i) => i + 1);
    setSelectedIdx(null);
    setBuiltTokens([]);
    setChecked(false);
    setIsCorrect(false);
  };

  const handleRestart = () => {
    setIdx(0);
    setSelectedIdx(null);
    setBuiltTokens([]);
    setChecked(false);
    setIsCorrect(false);
    setScore(0);
  };

  return (
    <div className="space-y-6 animate-view-in max-w-2xl mx-auto">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-violet-500 min-h-[44px] cursor-pointer"
        >
          <ArrowRight className="w-4 h-4" />
          <span>بازگشت به تمرین‌ها</span>
        </button>
        {!finished && (
          <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            سوال {formatNumber(idx + 1, digits)} از {formatNumber(questions.length, digits)}
          </span>
        )}
      </div>

      {finished ? (
        <div className="flamingo-surface rounded-3xl p-8 text-center space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-violet-500/15 text-violet-500 mx-auto flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              پایان تمرین
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 tabular-nums">
              پاسخ صحیح: {formatNumber(score, digits)} از {formatNumber(questions.length, digits)} (
              {formatPercent((score / Math.max(1, questions.length)) * 100, digits)})
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={handleRestart}
              className="min-h-[46px] px-5 py-2.5 rounded-2xl text-sm font-medium flamingo-subtle text-slate-800 dark:text-slate-200 inline-flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>تمرین دوباره</span>
            </button>
            <button
              type="button"
              onClick={onBack}
              className="flamingo-cta min-h-[46px] px-6 py-2.5 rounded-2xl text-sm font-semibold cursor-pointer"
            >
              بازگشت به مرکز تمرین
            </button>
          </div>
        </div>
      ) : (
        <div className="flamingo-surface rounded-3xl p-6 space-y-5">
          <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
            <span className="ltr-inline font-semibold">{q.level}</span>
            <span aria-hidden="true">·</span>
            <span>{CATEGORY_LABELS_FA[q.category]}</span>
          </div>

          <h2 className="text-base md:text-lg font-bold text-slate-900 dark:text-slate-100 leading-relaxed">
            {q.promptFa}
          </h2>

          {q.sentenceEn && (
            <div className="p-4 rounded-2xl flamingo-subtle text-center font-en text-lg font-semibold text-slate-900 dark:text-white">
              {q.sentenceEn}
            </div>
          )}

          {q.audioTextEn && (
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => speakEnglish(q.audioTextEn!, 0.92)}
                className="flamingo-cta min-h-[46px] px-5 py-2.5 rounded-2xl text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                <span>پخش صوت</span>
              </button>
              <button
                type="button"
                onClick={() => speakEnglish(q.audioTextEn!, 0.68)}
                className="min-h-[46px] px-4 py-2.5 rounded-2xl text-sm font-medium flamingo-subtle text-slate-800 dark:text-slate-200 cursor-pointer"
              >
                پخش آهسته
              </button>
            </div>
          )}

          {/* Sentence Builder mode */}
          {mode === 'sentence-builder' && q.wordTokens ? (
            <div className="space-y-4">
              <div
                dir="ltr"
                className="min-h-[68px] p-3 rounded-2xl border border-dashed border-slate-300 dark:border-[#2c3f63] flex flex-wrap gap-2 items-center"
              >
                {builtTokens.length === 0 ? (
                  <span className="text-xs text-slate-400 px-2">
                    روی واژه‌های پایین بزنید تا جمله ساخته شود...
                  </span>
                ) : (
                  builtTokens.map((tokenIdx, pos) => (
                    <button
                      key={`${tokenIdx}-${pos}`}
                      type="button"
                      disabled={checked}
                      onClick={() =>
                        setBuiltTokens((prev) => prev.filter((_, i) => i !== pos))
                      }
                      className="font-en text-sm font-medium px-3.5 py-2 rounded-xl bg-violet-600 text-white cursor-pointer disabled:cursor-default min-h-[40px]"
                    >
                      {q.wordTokens![tokenIdx]}
                    </button>
                  ))
                )}
              </div>

              <div dir="ltr" className="flex flex-wrap gap-2">
                {q.wordTokens.map((tok, tIdx) => {
                  const used = builtTokens.includes(tIdx);
                  return (
                    <button
                      key={tIdx}
                      type="button"
                      disabled={used || checked}
                      onClick={() => setBuiltTokens((prev) => [...prev, tIdx])}
                      className={`font-en text-sm font-medium px-3.5 py-2 rounded-xl border min-h-[42px] cursor-pointer transition-colors ${
                        used
                          ? 'opacity-30 border-slate-300 dark:border-slate-700 cursor-default'
                          : 'flamingo-surface hover:border-violet-400 text-slate-900 dark:text-slate-100'
                      }`}
                    >
                      {tok}
                    </button>
                  );
                })}
              </div>

              {!checked && (
                <button
                  type="button"
                  disabled={builtTokens.length === 0}
                  onClick={handleCheckSentence}
                  className="w-full flamingo-cta min-h-[48px] rounded-2xl text-sm font-semibold cursor-pointer disabled:opacity-40"
                >
                  بررسی جمله
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-2.5">
              {q.options?.map((opt, oIdx) => {
                let cls =
                  'border-slate-200 dark:border-[#1f2d47] hover:border-violet-400 text-slate-800 dark:text-slate-200';
                if (checked) {
                  if (oIdx === q.correctOptionIndex) {
                    cls =
                      'border-emerald-500 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 font-semibold';
                  } else if (oIdx === selectedIdx && !isCorrect) {
                    cls =
                      'border-rose-500 bg-rose-500/12 text-rose-700 dark:text-rose-300';
                  } else {
                    cls = 'border-slate-200 dark:border-[#1f2d47] opacity-50';
                  }
                }
                return (
                  <button
                    key={oIdx}
                    type="button"
                    disabled={checked}
                    onClick={() => handleSelectOption(oIdx)}
                    className={`w-full min-h-[50px] px-4 py-3 rounded-xl border text-sm text-right transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          )}

          {checked && (
            <div className="space-y-4 animate-view-in">
              <div
                className={`p-4 rounded-2xl text-xs leading-relaxed flex items-start gap-2.5 ${
                  isCorrect
                    ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300'
                    : 'bg-rose-500/12 text-rose-700 dark:text-rose-300'
                }`}
              >
                {isCorrect ? (
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                ) : (
                  <XCircle className="w-5 h-5 shrink-0" />
                )}
                <div className="space-y-1">
                  <div className="font-bold">
                    {isCorrect ? 'عالی! پاسخ درست است.' : 'پاسخ نادرست است.'}
                  </div>
                  {q.targetSentenceEn && !isCorrect && (
                    <div className="font-en text-right font-semibold">
                      {q.targetSentenceEn}
                    </div>
                  )}
                  <p>{q.explanationFa}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleNext}
                className="w-full flamingo-cta min-h-[48px] rounded-2xl text-sm font-semibold cursor-pointer"
              >
                {idx + 1 < questions.length ? 'سوال بعدی' : 'مشاهده نتیجه'}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ================= 3. VOCABULARY MATCHING =================
function MatchingSession({
  preferences,
  onBack,
  onRecordAnswer,
}: {
  preferences: UserPreferences;
  onBack: () => void;
  onRecordAnswer: (
    category: SkillCategory,
    isCorrect: boolean,
    xpEarned?: number,
    minutes?: number,
  ) => void;
}) {
  const { digits } = preferences;
  const pairs = useMemo(() => {
    const pool = VOCABULARY_ITEMS.filter(
      (v) => v.level === preferences.currentLevel || v.level === 'A1',
    ).slice(0, 6);
    return pool.length >= 5 ? pool.slice(0, 5) : VOCABULARY_ITEMS.slice(0, 5);
  }, [preferences.currentLevel]);

  const shuffledFa = useMemo(
    () => [...pairs].sort((a, b) => a.translationFa.localeCompare(b.translationFa)),
    [pairs],
  );

  const [selectedEn, setSelectedEn] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongId, setWrongId] = useState<string | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const allMatched = matchedIds.length === pairs.length;

  const handlePickFa = (faItemId: string) => {
    if (!selectedEn || matchedIds.includes(faItemId)) return;
    if (selectedEn === faItemId) {
      setMatchedIds((prev) => [...prev, faItemId]);
      setSelectedEn(null);
      setWrongId(null);
      onRecordAnswer('vocabulary', true, 6, 0.3);
    } else {
      setWrongId(faItemId);
      setMistakes((m) => m + 1);
      onRecordAnswer('vocabulary', false, 1, 0.2);
      setTimeout(() => setWrongId(null), 500);
    }
  };

  return (
    <div className="space-y-6 animate-view-in max-w-3xl mx-auto">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-violet-500 min-h-[44px] cursor-pointer"
        >
          <ArrowRight className="w-4 h-4" />
          <span>بازگشت به تمرین‌ها</span>
        </button>
        <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
          تطبیق‌شده: {formatNumber(matchedIds.length, digits)} از {formatNumber(pairs.length, digits)}
        </span>
      </div>

      {allMatched ? (
        <div className="flamingo-surface rounded-3xl p-8 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 text-emerald-500 mx-auto flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
            همه واژه‌ها با موفقیت تطبیق داده شدند
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 tabular-nums">
            تعداد خطا در این دور: {formatNumber(mistakes, digits)}
          </p>
          <button
            type="button"
            onClick={onBack}
            className="flamingo-cta min-h-[46px] px-6 py-2.5 rounded-2xl text-sm font-semibold cursor-pointer"
          >
            بازگشت به مرکز تمرین
          </button>
        </div>
      ) : (
        <div className="flamingo-surface rounded-3xl p-6 space-y-5">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            ابتدا یک واژه انگلیسی را انتخاب کنید، سپس روی معنی فارسی آن بزنید.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2.5">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">انگلیسی</div>
              {pairs.map((p) => {
                const matched = matchedIds.includes(p.id);
                const selected = selectedEn === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    disabled={matched}
                    onClick={() => {
                      setSelectedEn(p.id);
                      speakEnglish(p.word);
                    }}
                    className={`w-full min-h-[52px] px-4 rounded-xl border font-en text-sm font-semibold cursor-pointer transition-colors ${
                      matched
                        ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 opacity-60 cursor-default'
                        : selected
                          ? 'border-violet-500 bg-violet-600 text-white'
                          : 'flamingo-surface hover:border-violet-400 text-slate-900 dark:text-white'
                    }`}
                  >
                    {p.word}
                  </button>
                );
              })}
            </div>

            <div className="space-y-2.5">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">فارسی</div>
              {shuffledFa.map((p) => {
                const matched = matchedIds.includes(p.id);
                const wrong = wrongId === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    disabled={matched}
                    onClick={() => handlePickFa(p.id)}
                    className={`w-full min-h-[52px] px-4 rounded-xl border text-sm font-medium cursor-pointer transition-colors ${
                      matched
                        ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 opacity-60 cursor-default'
                        : wrong
                          ? 'border-rose-500 bg-rose-500/15 text-rose-600 dark:text-rose-400'
                          : 'flamingo-surface hover:border-sky-400 text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {p.translationFa}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ================= 4. TIMED 60-SECOND QUIZ =================
function TimedQuizSession({
  preferences,
  bestScore,
  onBack,
  onRecordAnswer,
  onSaveBest,
}: {
  preferences: UserPreferences;
  bestScore: number;
  onBack: () => void;
  onRecordAnswer: (
    category: SkillCategory,
    isCorrect: boolean,
    xpEarned?: number,
    minutes?: number,
  ) => void;
  onSaveBest: (score: number) => void;
}) {
  const { digits } = preferences;
  const pool = useMemo(
    () =>
      PRACTICE_QUESTIONS.filter(
        (q) => q.options && q.correctOptionIndex !== undefined && !q.audioTextEn,
      ),
    [],
  );

  const [timeLeft, setTimeLeft] = useState(60);
  const [cursor, setCursor] = useState(0);
  const [score, setScore] = useState(0);
  const [ended, setEnded] = useState(false);

  useEffect(() => {
    if (ended) return;
    const timer = window.setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          setEnded(true);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [ended]);

  useEffect(() => {
    if (ended) {
      onSaveBest(score);
    }
  }, [ended, score, onSaveBest]);

  const current = pool[cursor % pool.length];

  const handleAnswer = (optIdx: number) => {
    if (ended) return;
    const correct = optIdx === current.correctOptionIndex;
    if (correct) setScore((s) => s + 1);
    onRecordAnswer(current.category, correct, correct ? 5 : 1, 0.15);
    setCursor((c) => c + 1);
  };

  return (
    <div className="space-y-6 animate-view-in max-w-2xl mx-auto">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-violet-500 min-h-[44px] cursor-pointer"
        >
          <ArrowRight className="w-4 h-4" />
          <span>پایان و بازگشت</span>
        </button>

        <div className="flex items-center gap-4 text-sm font-bold tabular-nums">
          <span className="text-violet-600 dark:text-violet-400">
            امتیاز: {formatNumber(score, digits)}
          </span>
          <span
            className={
              timeLeft <= 10
                ? 'text-rose-600 dark:text-rose-400'
                : 'text-sky-600 dark:text-sky-400'
            }
          >
            {formatNumber(timeLeft, digits)} ثانیه
          </span>
        </div>
      </div>

      {ended ? (
        <div className="flamingo-surface rounded-3xl p-8 text-center space-y-5">
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
            زمان به پایان رسید
          </h2>
          <div className="text-4xl font-bold tabular-nums text-violet-600 dark:text-violet-400">
            {formatNumber(score, digits)} پاسخ درست
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            بهترین رکورد ثبت‌شده شما: {formatNumber(Math.max(bestScore, score), digits)}
          </p>
          <div className="flex justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setTimeLeft(60);
                setScore(0);
                setCursor((c) => c + 1);
                setEnded(false);
              }}
              className="flamingo-cta min-h-[46px] px-6 py-2.5 rounded-2xl text-sm font-semibold cursor-pointer"
            >
              تلاش دوباره
            </button>
            <button
              type="button"
              onClick={onBack}
              className="min-h-[46px] px-5 py-2.5 rounded-2xl text-sm font-medium flamingo-subtle text-slate-800 dark:text-slate-200 cursor-pointer"
            >
              بازگشت
            </button>
          </div>
        </div>
      ) : (
        <div className="flamingo-surface rounded-3xl p-6 space-y-5">
          <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-violet-500 transition-all duration-300"
              style={{ width: `${(timeLeft / 60) * 100}%` }}
            />
          </div>
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            {current.promptFa}
          </h2>
          {current.sentenceEn && (
            <p className="p-3.5 rounded-xl flamingo-subtle font-en text-center text-base font-semibold">
              {current.sentenceEn}
            </p>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {current.options?.map((opt, oIdx) => (
              <button
                key={oIdx}
                type="button"
                onClick={() => handleAnswer(oIdx)}
                className="min-h-[50px] px-4 py-3 rounded-xl border border-slate-200 dark:border-[#1f2d47] hover:border-violet-500 text-sm text-right text-slate-800 dark:text-slate-200 cursor-pointer transition-colors"
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ================= 5. PLACEMENT TEST (A1-C2) =================
function PlacementTestSession({
  preferences,
  onBack,
  onComplete,
}: {
  preferences: UserPreferences;
  onBack: () => void;
  onComplete: (result: PlacementResult) => void;
}) {
  const { digits } = preferences;
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [result, setResult] = useState<PlacementResult | null>(null);

  const q = PLACEMENT_QUESTIONS[idx];

  const handleChoose = (optIdx: number) => {
    const nextAnswers = [...answers, optIdx];
    setAnswers(nextAnswers);

    if (idx + 1 < PLACEMENT_QUESTIONS.length) {
      setIdx((i) => i + 1);
      return;
    }

    // Score placement accurately across categories and CEFR levels
    let correctCount = 0;
    const breakdown: Record<SkillCategory, { correct: number; total: number }> = {
      vocabulary: { correct: 0, total: 0 },
      grammar: { correct: 0, total: 0 },
      listening: { correct: 0, total: 0 },
      reading: { correct: 0, total: 0 },
      writing: { correct: 0, total: 0 },
    };

    PLACEMENT_QUESTIONS.forEach((question, qIndex) => {
      const ok = nextAnswers[qIndex] === question.correctIndex;
      if (ok) correctCount += 1;
      breakdown[question.category].total += 1;
      if (ok) breakdown[question.category].correct += 1;
    });

    const pct = Math.round((correctCount / PLACEMENT_QUESTIONS.length) * 100);
    let level: CEFRLevel = 'A1';
    if (pct >= 90) level = 'C2';
    else if (pct >= 76) level = 'C1';
    else if (pct >= 62) level = 'B2';
    else if (pct >= 45) level = 'B1';
    else if (pct >= 28) level = 'A2';

    const finalResult: PlacementResult = {
      level,
      score: correctCount,
      total: PLACEMENT_QUESTIONS.length,
      percentage: pct,
      completedAt: Date.now(),
      categoryBreakdown: breakdown,
    };

    setResult(finalResult);
    onComplete(finalResult);
  };

  return (
    <div className="space-y-6 animate-view-in max-w-2xl mx-auto">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-violet-500 min-h-[44px] cursor-pointer"
        >
          <ArrowRight className="w-4 h-4" />
          <span>بازگشت</span>
        </button>
        {!result && (
          <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            سوال {formatNumber(idx + 1, digits)} از {formatNumber(PLACEMENT_QUESTIONS.length, digits)}
          </span>
        )}
      </div>

      {result ? (
        <div className="flamingo-surface rounded-3xl p-6 md:p-8 space-y-6">
          <div className="text-center space-y-2">
            <div className="text-xs text-sky-600 dark:text-sky-400 font-medium">
              نتیجه آزمون تعیین سطح فلامینگو
            </div>
            <div className="text-5xl font-bold font-en text-violet-600 dark:text-violet-400">
              {result.level}
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 tabular-nums">
              {formatNumber(result.score, digits)} پاسخ صحیح از{' '}
              {formatNumber(result.total, digits)} ({formatPercent(result.percentage, digits)})
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              سطح یادگیری پروفایل شما به‌صورت خودکار روی {result.level} تنظیم شد.
            </p>
          </div>

          <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-[#1f2d47]">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              تفکیک عملکرد بر اساس مهارت
            </h3>
            {(Object.keys(result.categoryBreakdown) as SkillCategory[])
              .filter((k) => result.categoryBreakdown[k].total > 0)
              .map((cat) => {
                const st = result.categoryBreakdown[cat];
                const pct = Math.round((st.correct / st.total) * 100);
                return (
                  <div key={cat} className="space-y-1">
                    <div className="flex justify-between text-xs text-slate-700 dark:text-slate-300">
                      <span>{CATEGORY_LABELS_FA[cat]}</span>
                      <span className="tabular-nums">
                        {formatNumber(st.correct, digits)}/{formatNumber(st.total, digits)} (
                        {formatPercent(pct, digits)})
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-violet-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
          </div>

          <button
            type="button"
            onClick={onBack}
            className="w-full flamingo-cta min-h-[48px] rounded-2xl text-sm font-semibold cursor-pointer"
          >
            ادامه با سطح {result.level}
          </button>
        </div>
      ) : (
        <div className="flamingo-surface rounded-3xl p-6 space-y-5">
          <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-violet-500 transition-all duration-300"
              style={{
                width: `${((idx + 1) / PLACEMENT_QUESTIONS.length) * 100}%`,
              }}
            />
          </div>

          <div className="text-xs text-slate-500 dark:text-slate-400">
            <span className="ltr-inline font-semibold">{q.level}</span> ·{' '}
            {CATEGORY_LABELS_FA[q.category]}
          </div>

          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            {q.promptFa}
          </h2>

          <div className="p-4 rounded-2xl flamingo-subtle font-en text-center text-base font-semibold text-slate-900 dark:text-white">
            {q.stemEn}
          </div>

          <div className="space-y-2.5">
            {q.options.map((opt, optIdx) => (
              <button
                key={optIdx}
                type="button"
                onClick={() => handleChoose(optIdx)}
                className="w-full min-h-[50px] px-4 py-3 rounded-xl border border-slate-200 dark:border-[#1f2d47] hover:border-violet-500 text-sm text-right text-slate-800 dark:text-slate-200 cursor-pointer transition-colors"
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
