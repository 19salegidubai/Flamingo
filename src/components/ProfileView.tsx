import { useRef, useState } from 'react';
import {
  Bell,
  Crown,
  Download,
  Moon,
  Sun,
  Trash2,
  Type,
  Upload,
} from 'lucide-react';
import { CEFR_LEVELS } from '../data/vocabulary';
import {
  AppProgressState,
  CEFRLevel,
  DigitFormat,
  FontSizePref,
  UserPreferences,
} from '../types/flamingo';
import { formatNumber } from '../utils/format';

interface ProfileViewProps {
  preferences: UserPreferences;
  progress: AppProgressState;
  onUpdatePreferences: (patch: Partial<UserPreferences>) => void;
  onExportBackup: () => string;
  onImportBackup: (raw: string) => { ok: boolean; error?: string };
  onResetData: () => void;
  onOpenSubscription: () => void;
  onNotify: (msg: string) => void;
}

export function ProfileView({
  preferences,
  progress,
  onUpdatePreferences,
  onExportBackup,
  onImportBackup,
  onResetData,
  onOpenSubscription,
  onNotify,
}: ProfileViewProps) {
  const { digits } = preferences;
  const [nameInput, setNameInput] = useState(preferences.displayName);
  const [confirmReset, setConfirmReset] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleSaveName = () => {
    const trimmed = nameInput.trim();
    if (!trimmed) return;
    onUpdatePreferences({ displayName: trimmed });
    onNotify('نام پروفایل ذخیره شد.');
  };

  const handleDownloadBackup = () => {
    try {
      const json = onExportBackup();
      const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `flamingo-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      onNotify('فایل پشتیبان محلی آماده و دانلود شد.');
    } catch {
      onNotify('خطا در ایجاد فایل پشتیبان.');
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = onImportBackup(String(reader.result ?? ''));
      if (result.ok) {
        onNotify('اطلاعات پشتیبان با موفقیت بازیابی شد.');
      } else {
        onNotify(result.error ?? 'بازیابی فایل ناموفق بود.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const dailyGoals = [30, 60, 100, 150];
  const fontOptions: { id: FontSizePref; label: string }[] = [
    { id: 'sm', label: 'کوچک' },
    { id: 'md', label: 'متوسط' },
    { id: 'lg', label: 'بزرگ' },
  ];

  const initialChar = preferences.displayName.trim().charAt(0) || 'ف';

  return (
    <div className="space-y-6 animate-view-in max-w-3xl">
      <div className="space-y-1">
        <h1 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-100">
          پروفایل و تنظیمات
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          استفاده بدون نیاز به رمز عبور یا احراز هویت بیومتریک · ذخیره کاملاً محلی و آفلاین.
        </p>
      </div>

      {/* User Profile Card */}
      <section className="flamingo-surface rounded-2xl p-6 space-y-5">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl flamingo-cta flex items-center justify-center text-xl font-bold shrink-0">
            {initialChar}
          </div>
          <div className="space-y-0.5 min-w-0">
            <div className="text-lg font-bold text-slate-900 dark:text-slate-100 truncate">
              {preferences.displayName}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              سطح <span className="ltr-inline font-semibold">{preferences.currentLevel}</span> ·{' '}
              {formatNumber(progress.totalXp, digits)} XP ·{' '}
              {formatNumber(progress.completedLessonIds.length, digits)} درس تکمیل‌شده
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            placeholder="نام نمایشی شما"
            aria-label="نام نمایشی"
            className="flex-1 min-h-[46px] px-4 rounded-xl border border-slate-300 dark:border-[#2a3b5c] bg-white dark:bg-[#080d1a] text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
          <button
            type="button"
            onClick={handleSaveName}
            className="min-h-[46px] px-6 rounded-xl text-sm font-semibold flamingo-cta cursor-pointer whitespace-nowrap"
          >
            ذخیره نام
          </button>
        </div>
      </section>

      {/* Learning Preferences */}
      <section className="flamingo-surface rounded-2xl p-6 space-y-5">
        <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
          تنظیمات یادگیری
        </h2>

        <div className="space-y-2">
          <label className="text-xs font-medium text-slate-600 dark:text-slate-400 block">
            سطح زبان انگلیسی فعلی (CEFR)
          </label>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {CEFR_LEVELS.map((lvl) => (
              <button
                key={lvl.id}
                type="button"
                onClick={() => {
                  onUpdatePreferences({ currentLevel: lvl.id as CEFRLevel });
                  onNotify(`سطح یادگیری به ${lvl.id} تغییر کرد.`);
                }}
                className={`min-h-[44px] rounded-xl border text-xs font-semibold font-en cursor-pointer transition-colors ${
                  preferences.currentLevel === lvl.id
                    ? 'bg-violet-600 text-white border-violet-500'
                    : 'flamingo-subtle border-transparent text-slate-700 dark:text-slate-300 hover:border-violet-400'
                }`}
              >
                {lvl.id}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-medium text-slate-600 dark:text-slate-400 block">
            هدف امتیاز روزانه (XP)
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {dailyGoals.map((goal) => (
              <button
                key={goal}
                type="button"
                onClick={() => {
                  onUpdatePreferences({ dailyGoalXp: goal });
                  onNotify(`هدف روزانه روی ${formatNumber(goal, digits)} XP تنظیم شد.`);
                }}
                className={`min-h-[44px] rounded-xl border text-xs font-semibold tabular-nums cursor-pointer transition-colors ${
                  preferences.dailyGoalXp === goal
                    ? 'bg-violet-600 text-white border-violet-500'
                    : 'flamingo-subtle border-transparent text-slate-700 dark:text-slate-300 hover:border-violet-400'
                }`}
              >
                {formatNumber(goal, digits)} XP
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Appearance & Accessibility */}
      <section className="flamingo-surface rounded-2xl p-6 space-y-5">
        <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
          ظاهر، فونت و اعداد
        </h2>

        {/* Theme Switch */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {preferences.theme === 'dark' ? (
              <Moon className="w-5 h-5 text-violet-400" />
            ) : (
              <Sun className="w-5 h-5 text-amber-500" />
            )}
            <div>
              <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                پوسته نمایش
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {preferences.theme === 'dark' ? 'تم تیره (پیش‌فرض سرمه‌ای)' : 'تم روشن'}
              </div>
            </div>
          </div>

          <div className="inline-flex p-1 rounded-xl flamingo-subtle">
            <button
              type="button"
              onClick={() => onUpdatePreferences({ theme: 'dark' })}
              className={`px-3.5 py-2 text-xs font-medium rounded-lg cursor-pointer transition-colors ${
                preferences.theme === 'dark'
                  ? 'bg-violet-600 text-white'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              تیره
            </button>
            <button
              type="button"
              onClick={() => onUpdatePreferences({ theme: 'light' })}
              className={`px-3.5 py-2 text-xs font-medium rounded-lg cursor-pointer transition-colors ${
                preferences.theme === 'light'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              روشن
            </button>
          </div>
        </div>

        {/* Font Size */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-4 border-t border-slate-200 dark:border-[#1f2d47]">
          <div className="flex items-center gap-3">
            <Type className="w-5 h-5 text-sky-500" />
            <div>
              <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                اندازه متن
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                تنظیم خوانایی فارسی و انگلیسی در سراسر برنامه
              </div>
            </div>
          </div>

          <div className="inline-flex p-1 rounded-xl flamingo-subtle self-start">
            {fontOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onUpdatePreferences({ fontSize: opt.id })}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg cursor-pointer transition-colors ${
                  preferences.fontSize === opt.id
                    ? 'bg-violet-600 text-white'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Digit Formatting */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-4 border-t border-slate-200 dark:border-[#1f2d47]">
          <div>
            <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
              قالب نمایش اعداد
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              نمایش ارقام فارسی (۱۲۳) یا انگلیسی (123)
            </div>
          </div>

          <div className="inline-flex p-1 rounded-xl flamingo-subtle self-start">
            {(
              [
                { id: 'fa', label: 'فارسی (۱۲۳)' },
                { id: 'en', label: 'English (123)' },
              ] as { id: DigitFormat; label: string }[]
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onUpdatePreferences({ digits: opt.id })}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg cursor-pointer transition-colors whitespace-nowrap ${
                  preferences.digits === opt.id
                    ? 'bg-violet-600 text-white'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Notifications */}
        <div className="flex items-center justify-between gap-4 pt-4 border-t border-slate-200 dark:border-[#1f2d47]">
          <div className="flex items-center gap-3">
            <Bell className="w-5 h-5 text-emerald-500" />
            <div>
              <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                یادآور روزانه مطالعه
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {preferences.notificationsEnabled
                  ? `فعال · ساعت پیشنهادی ${formatNumber(preferences.reminderTime, digits)}`
                  : 'غیرفعال'}
              </div>
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={preferences.notificationsEnabled}
            onClick={() =>
              onUpdatePreferences({
                notificationsEnabled: !preferences.notificationsEnabled,
              })
            }
            className={`relative w-12 h-7 rounded-full transition-colors cursor-pointer shrink-0 ${
              preferences.notificationsEnabled ? 'bg-violet-600' : 'bg-slate-400/50'
            }`}
          >
            <span
              className={`absolute top-1 w-5 h-5 rounded-full bg-white transition-transform ${
                preferences.notificationsEnabled ? 'right-6' : 'right-1'
              }`}
            />
          </button>
        </div>
      </section>

      {/* Subscription Management */}
      <section className="flamingo-surface rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-amber-500/15 text-amber-500 flex items-center justify-center shrink-0">
            <Crown className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
              مدیریت اشتراک (رایگان / Pro)
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              مشاهده امکانات نسخه حرفه‌ای و ساختار ماژولار اشتراک
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={onOpenSubscription}
          className="min-h-[44px] px-5 py-2.5 rounded-xl text-xs font-semibold border border-violet-500/40 text-violet-600 dark:text-violet-400 hover:bg-violet-500/10 cursor-pointer whitespace-nowrap"
        >
          مشاهده طرح‌ها
        </button>
      </section>

      {/* Local Backup, Restore & Data Reset */}
      <section className="flamingo-surface rounded-2xl p-6 space-y-4">
        <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
          پشتیبان‌گیری محلی و مدیریت داده‌ها
        </h2>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleDownloadBackup}
            className="min-h-[44px] px-4 py-2.5 rounded-xl text-xs font-semibold flamingo-subtle text-slate-800 dark:text-slate-200 inline-flex items-center gap-2 hover:bg-violet-500/15 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>خروجی پشتیبان (JSON)</span>
          </button>

          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="min-h-[44px] px-4 py-2.5 rounded-xl text-xs font-semibold flamingo-subtle text-slate-800 dark:text-slate-200 inline-flex items-center gap-2 hover:bg-sky-500/15 cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            <span>بازیابی از فایل</span>
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            onChange={handleFileChange}
            className="hidden"
          />

          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="min-h-[44px] px-4 py-2.5 rounded-xl text-xs font-semibold border border-rose-500/40 text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 inline-flex items-center gap-2 cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            <span>بازنشانی کامل داده‌ها</span>
          </button>
        </div>
      </section>

      {/* In-app Reset Confirmation Dialog */}
      {confirmReset && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-3xl bg-white dark:bg-[#0f1729] border border-slate-200 dark:border-[#1f2d47] p-6 space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              بازنشانی اطلاعات محلی
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              آیا مطمئن هستید که می‌خواهید تمامی امتیازها، درس‌های تکمیل‌شده و تاریخچه مرور واژگان را پاک کنید؟ این عمل قابل بازگشت نیست.
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[44px] px-4 py-2 rounded-xl text-sm font-medium flamingo-subtle text-slate-800 dark:text-slate-200 cursor-pointer"
              >
                انصراف
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetData();
                  setConfirmReset(false);
                  onNotify('تمامی داده‌های محلی بازنشانی شدند.');
                }}
                className="min-h-[44px] px-5 py-2 rounded-xl text-sm font-semibold bg-rose-600 hover:bg-rose-700 text-white cursor-pointer"
              >
                بله، پاک کن
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
