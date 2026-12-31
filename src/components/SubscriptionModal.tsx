import { Check, Lock, X } from 'lucide-react';

interface SubscriptionModalProps {
  open: boolean;
  onClose: () => void;
}

export function SubscriptionModal({ open, onClose }: SubscriptionModalProps) {
  if (!open) return null;

  const freeFeatures = [
    'دسترسی به درس‌های پایه سطوح A1 و A2',
    'مرور هوشمند واژگان با الگوریتم محلی SM-2',
    'تمرین‌های روزانه و آزمون تعیین سطح',
    'ثبت آمار پیشرفت، زنجیره روزانه و دستاوردها',
  ];

  const proFeatures = [
    'دسترسی کامل به تمامی سطوح CEFR (A1 تا C2)',
    'بانک کامل دروس گرامر پیشرفته و تحلیل متن',
    'تمرین‌های نامحدود و آزمون‌های جامع پایان فصل',
    'تحلیل عمیق نقاط ضعف و گزارش‌های پیشرفته یادگیری',
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sub-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-t-3xl sm:rounded-3xl bg-white dark:bg-[#0f1729] border border-slate-200 dark:border-[#1f2d47] p-6 space-y-5 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <h2 id="sub-modal-title" className="text-lg font-bold text-slate-900 dark:text-slate-100">
              مدیریت اشتراک فلامینگو
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              مدل فریمیوم (Freemium) با ساختار ماژولار برای اتصال درگاه پرداخت در آینده
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-w-[40px] min-h-[40px] rounded-xl flamingo-subtle flex items-center justify-center text-slate-600 dark:text-slate-300 cursor-pointer"
            aria-label="بستن"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Free */}
          <div className="rounded-2xl border border-slate-200 dark:border-[#1f2d47] p-5 space-y-3">
            <div>
              <div className="text-xs text-sky-600 dark:text-sky-400 font-medium">طرح فعال فعلی</div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                نسخه رایگان
              </h3>
            </div>
            <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
              {freeFeatures.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Pro */}
          <div className="rounded-2xl border border-violet-500/50 bg-violet-500/5 p-5 space-y-3">
            <div>
              <div className="text-xs text-violet-600 dark:text-violet-400 font-medium inline-flex items-center gap-1">
                <Lock className="w-3 h-3" />
                <span>در انتظار اتصال درگاه پرداخت</span>
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                نسخه حرفه‌ای (Pro)
              </h3>
            </div>
            <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
              {proFeatures.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-violet-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="p-4 rounded-2xl flamingo-subtle text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          توجه: در این نسخه هیچ پرداخت ساختگی یا تأیید خرید شبیه‌سازی‌شده‌ای انجام نمی‌شود. تمامی امکانات آموزشی پایه و مرور هوشمند کاملاً آفلاین و رایگان در دسترس شماست.
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-6 py-2.5 rounded-2xl text-sm font-semibold flamingo-cta cursor-pointer"
          >
            متوجه شدم
          </button>
        </div>
      </div>
    </div>
  );
}
