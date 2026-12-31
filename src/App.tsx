import { useCallback, useEffect, useState } from 'react';
import {
  BarChart3,
  BookOpen,
  Dumbbell,
  Home,
  Moon,
  Sun,
  User,
} from 'lucide-react';
import { BrandMark } from './components/BrandMark';
import { HomeView } from './components/HomeView';
import { LearningView } from './components/LearningView';
import { PracticeView } from './components/PracticeView';
import { ProfileView } from './components/ProfileView';
import { ProgressView } from './components/ProgressView';
import { SubscriptionModal } from './components/SubscriptionModal';
import { useFlamingoStore } from './hooks/useFlamingoStore';
import { ExerciseMode, Lesson, TabId } from './types/flamingo';
import { formatNumber } from './utils/format';

const NAV_ITEMS: { id: TabId; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'خانه', icon: Home },
  { id: 'learning', label: 'آموزش', icon: BookOpen },
  { id: 'practice', label: 'تمرین', icon: Dumbbell },
  { id: 'progress', label: 'پیشرفت', icon: BarChart3 },
  { id: 'profile', label: 'پروفایل', icon: User },
];

export default function App() {
  const store = useFlamingoStore();
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [activeExerciseMode, setActiveExerciseMode] = useState<ExerciseMode | null>(null);
  const [subscriptionOpen, setSubscriptionOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const notify = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(t);
  }, [toast]);

  // Basic browser back support for nested lesson/exercise screens
  useEffect(() => {
    const onPopState = () => {
      if (activeLesson) {
        setActiveLesson(null);
      } else if (activeExerciseMode) {
        setActiveExerciseMode(null);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [activeLesson, activeExerciseMode]);

  const handleNavigateTab = useCallback((tab: TabId) => {
    setActiveTab(tab);
    setActiveLesson(null);
    setActiveExerciseMode(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenLesson = useCallback(
    (lesson: Lesson) => {
      store.markLastLesson(lesson.id);
      setActiveTab('learning');
      setActiveLesson(lesson);
      setActiveExerciseMode(null);
      window.history.pushState({ view: 'lesson' }, '');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [store],
  );

  const handleStartExercise = useCallback((mode: ExerciseMode) => {
    setActiveTab('practice');
    setActiveLesson(null);
    setActiveExerciseMode(mode);
    window.history.pushState({ view: 'exercise' }, '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const toggleTheme = () => {
    store.updatePreferences({
      theme: store.preferences.theme === 'dark' ? 'light' : 'dark',
    });
  };

  return (
    <div className="min-h-screen flex bg-[#F4F6FB] text-slate-900 dark:bg-[#080D1A] dark:text-slate-100">
      {/* Desktop Right-Side RTL Navigation Rail */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 sticky top-0 h-screen border-l border-slate-200 dark:border-[#1f2d47] bg-white dark:bg-[#0b1121] p-5 justify-between">
        <div className="space-y-8">
          {/* Brand Lockup */}
          <button
            type="button"
            onClick={() => handleNavigateTab('home')}
            className="flex items-center gap-3 text-right cursor-pointer"
          >
            <BrandMark size={40} />
            <div>
              <div className="text-lg font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
                فلامینگو
              </div>
              <div className="text-[11px] font-en text-slate-500 dark:text-slate-400">
                FLAMINGO
              </div>
            </div>
          </button>

          {/* 5 Main Sections */}
          <nav className="space-y-1.5" aria-label="منوی اصلی">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigateTab(item.id)}
                  className={`w-full min-h-[46px] px-4 rounded-2xl flex items-center gap-3 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-violet-600/14 text-violet-700 dark:text-violet-300 font-semibold'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  <Icon className="w-5 h-5 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Quiet Brand Footer & Quick Theme Toggle */}
        <div className="pt-4 border-t border-slate-200 dark:border-[#1f2d47] space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span className="tabular-nums">
              {formatNumber(store.progress.totalXp, store.preferences.digits)} XP
            </span>
            <button
              type="button"
              onClick={toggleTheme}
              className="min-w-[38px] min-h-[38px] rounded-xl flamingo-subtle flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-violet-500 cursor-pointer"
              aria-label="تغییر پوسته تیره و روشن"
            >
              {store.preferences.theme === 'dark' ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
          </div>
          <div className="text-[11px] font-en text-slate-500 dark:text-slate-400 text-right">
            Learn English, Live Better.
          </div>
        </div>
      </aside>

      {/* Main Content Shell */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Compact Mobile/Tablet Header */}
        <header className="lg:hidden sticky top-0 z-30 h-14 px-4 flex items-center justify-between bg-white/90 dark:bg-[#080d1a]/90 backdrop-blur-md border-b border-slate-200 dark:border-[#1f2d47]">
          <button
            type="button"
            onClick={() => handleNavigateTab('home')}
            className="flex items-center gap-2.5 cursor-pointer whitespace-nowrap shrink-0"
          >
            <BrandMark size={30} />
            <span className="text-base font-bold text-slate-900 dark:text-white">
              فلامینگو
            </span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="min-w-[40px] min-h-[40px] rounded-xl flex items-center justify-center text-slate-600 dark:text-slate-300 cursor-pointer"
            aria-label="تغییر پوسته"
          >
            {store.preferences.theme === 'dark' ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </button>
        </header>

        {/* View Content */}
        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-24 lg:py-8">
          {activeTab === 'home' && (
            <HomeView
              preferences={store.preferences}
              progress={store.progress}
              todayLog={store.todayLog}
              effectiveStreak={store.effectiveStreak}
              onNavigateTab={handleNavigateTab}
              onOpenLesson={handleOpenLesson}
              onStartExercise={handleStartExercise}
            />
          )}

          {activeTab === 'learning' && (
            <LearningView
              preferences={store.preferences}
              progress={store.progress}
              activeLesson={activeLesson}
              onSelectLesson={setActiveLesson}
              onCompleteLesson={(id, xp, min) => {
                store.completeLesson(id, xp, min);
                notify(`درس با موفقیت ثبت شد (+${formatNumber(xp, store.preferences.digits)} XP)`);
              }}
              onToggleFavorite={store.toggleFavoriteVocab}
              onSubmitSRS={(id, rating) => {
                store.submitSRSReview(id, rating);
                notify('واژه به صف مرور هوشمند اضافه شد.');
              }}
              onRecordAnswer={store.recordExerciseAnswer}
              onOpenSubscription={() => setSubscriptionOpen(true)}
            />
          )}

          {activeTab === 'practice' && (
            <PracticeView
              preferences={store.preferences}
              progress={store.progress}
              activeMode={activeExerciseMode}
              onSelectMode={setActiveExerciseMode}
              onRecordAnswer={store.recordExerciseAnswer}
              onSubmitSRS={store.submitSRSReview}
              onToggleFavorite={store.toggleFavoriteVocab}
              onSavePlacement={(res) => {
                store.savePlacementResult(res);
                notify(`سطح شما ${res.level} تشخیص داده شد و ذخیره گردید.`);
              }}
              onRecordTimedBest={store.recordTimedQuizScore}
            />
          )}

          {activeTab === 'progress' && (
            <ProgressView
              preferences={store.preferences}
              progress={store.progress}
              effectiveStreak={store.effectiveStreak}
            />
          )}

          {activeTab === 'profile' && (
            <ProfileView
              preferences={store.preferences}
              progress={store.progress}
              onUpdatePreferences={store.updatePreferences}
              onExportBackup={store.exportBackupJson}
              onImportBackup={store.importBackupJson}
              onResetData={store.resetAllData}
              onOpenSubscription={() => setSubscriptionOpen(true)}
              onNotify={notify}
            />
          )}
        </main>
      </div>

      {/* Fixed Mobile Bottom Navigation (5 Tabs — Compact Thumb Zone) */}
      <nav
        aria-label="ناوبری پایین"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#0b1121]/95 backdrop-blur-md border-t border-slate-200 dark:border-[#1f2d47] pb-safe"
      >
        <div className="grid grid-cols-5 h-16 items-center">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigateTab(item.id)}
                className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 cursor-pointer transition-colors ${
                  active
                    ? 'text-violet-600 dark:text-violet-400'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[11px] font-medium whitespace-nowrap">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Subscription Modal */}
      <SubscriptionModal
        open={subscriptionOpen}
        onClose={() => setSubscriptionOpen(false)}
      />

      {/* Lightweight Toast Notification */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl bg-slate-900 dark:bg-violet-600 text-white text-xs font-medium shadow-xl whitespace-nowrap"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
