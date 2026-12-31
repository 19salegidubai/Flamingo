import { DigitFormat, SkillCategory } from '../types/flamingo';

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function toPersianDigits(input: string | number): string {
  return String(input).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)] ?? digit);
}

export function formatNumber(value: number | string, digits: DigitFormat): string {
  const formatted =
    typeof value === 'number'
      ? value.toLocaleString('en-US', { maximumFractionDigits: 1 })
      : value;
  return digits === 'fa' ? toPersianDigits(formatted) : formatted;
}

export function formatPercent(value: number, digits: DigitFormat): string {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  return digits === 'fa' ? `٪${toPersianDigits(clamped)}` : `${clamped}%`;
}

export function getTodayKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getYesterdayKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return getTodayKey(d);
}

export function getPastDateKeys(days: number): string[] {
  const keys: string[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    keys.push(getTodayKey(d));
  }
  return keys;
}

const WEEKDAY_LABELS_FA: Record<number, string> = {
  0: 'ی',
  1: 'د',
  2: 'س',
  3: 'چ',
  4: 'پ',
  5: 'ج',
  6: 'ش',
};

export function getShortWeekdayFa(dateKey: string): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(y, (m || 1) - 1, d || 1);
  return WEEKDAY_LABELS_FA[dt.getDay()] ?? '';
}

export function getShortDayLabel(dateKey: string, digits: DigitFormat): string {
  const [, m, d] = dateKey.split('-').map(Number);
  return formatNumber(`${m}/${d}`, digits);
}

export function formatDurationFa(totalMinutes: number, digits: DigitFormat): string {
  if (totalMinutes < 60) {
    return `${formatNumber(Math.max(0, Math.round(totalMinutes)), digits)} دقیقه`;
  }
  const hours = Math.floor(totalMinutes / 60);
  const mins = Math.round(totalMinutes % 60);
  if (mins === 0) {
    return `${formatNumber(hours, digits)} ساعت`;
  }
  return `${formatNumber(hours, digits)} ساعت و ${formatNumber(mins, digits)} دقیقه`;
}

export function getGreetingFa(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'صبح بخیر';
  if (hour < 17) return 'روز بخیر';
  if (hour < 21) return 'عصر بخیر';
  return 'شب بخیر';
}

export const CATEGORY_LABELS_FA: Record<SkillCategory, string> = {
  vocabulary: 'واژگان',
  grammar: 'گرامر',
  listening: 'شنیدن',
  reading: 'خواندن',
  writing: 'نوشتن',
};

export function canSpeakEnglish(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function speakEnglish(text: string, rate = 0.92, onDone?: () => void): boolean {
  if (!canSpeakEnglish()) {
    if (onDone) onDone();
    return false;
  }
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = rate;
    utterance.pitch = 1.0;

    const voices = window.speechSynthesis.getVoices();
    const enVoice =
      voices.find((v) => v.lang === 'en-US' && !v.localService) ||
      voices.find((v) => v.lang.startsWith('en-US')) ||
      voices.find((v) => v.lang.startsWith('en'));
    if (enVoice) {
      utterance.voice = enVoice;
    }

    utterance.onend = () => onDone?.();
    utterance.onerror = () => onDone?.();
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    onDone?.();
    return false;
  }
}

export function stopSpeaking(): void {
  if (!canSpeakEnglish()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // ignore
  }
}

export function normalizeSentence(input: string): string {
  return input
    .toLowerCase()
    .replace(/[.,!?;:'"]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}
