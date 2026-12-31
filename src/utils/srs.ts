import { SRSCardState, SRSRating } from '../types/flamingo';

const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Local SM-2 inspired spaced repetition algorithm.
 * Adapts interval and ease factor purely offline based on learner recall quality.
 */
export function createInitialSRSCard(vocabId: string): SRSCardState {
  return {
    vocabId,
    intervalDays: 0,
    easeFactor: 2.5,
    repetitions: 0,
    lapses: 0,
    dueAt: 0,
  };
}

export function reviewSRSCard(
  existing: SRSCardState | undefined,
  vocabId: string,
  rating: SRSRating,
  now: number = Date.now(),
): SRSCardState {
  const card = existing ? { ...existing } : createInitialSRSCard(vocabId);
  let { intervalDays, easeFactor, repetitions, lapses } = card;

  if (rating === 'again') {
    repetitions = 0;
    lapses += 1;
    intervalDays = 0;
    easeFactor = Math.max(1.3, Number((easeFactor - 0.2).toFixed(2)));
    return {
      vocabId,
      intervalDays,
      easeFactor,
      repetitions,
      lapses,
      lastReviewedAt: now,
      // Re-show in 10 minutes
      dueAt: now + 10 * 60 * 1000,
    };
  }

  if (rating === 'hard') {
    repetitions = Math.max(1, repetitions + 1);
    intervalDays = intervalDays === 0 ? 1 : Math.max(1, Math.round(intervalDays * 1.2));
    easeFactor = Math.max(1.3, Number((easeFactor - 0.14).toFixed(2)));
  } else if (rating === 'good') {
    if (repetitions === 0) {
      intervalDays = 1;
    } else if (repetitions === 1) {
      intervalDays = 4;
    } else {
      intervalDays = Math.max(2, Math.round(intervalDays * easeFactor));
    }
    repetitions += 1;
  } else {
    // easy
    if (repetitions === 0) {
      intervalDays = 4;
    } else if (repetitions === 1) {
      intervalDays = 7;
    } else {
      intervalDays = Math.max(4, Math.round(intervalDays * easeFactor * 1.3));
    }
    repetitions += 1;
    easeFactor = Number((easeFactor + 0.15).toFixed(2));
  }

  return {
    vocabId,
    intervalDays,
    easeFactor,
    repetitions,
    lapses,
    lastReviewedAt: now,
    dueAt: now + intervalDays * DAY_MS,
  };
}

export function isDueForReview(
  card: SRSCardState | undefined,
  now: number = Date.now(),
): boolean {
  if (!card) return true;
  return card.dueAt <= now;
}

export function getMasteryStageFa(card: SRSCardState | undefined): {
  label: string;
  tier: 'new' | 'learning' | 'mastered';
} {
  if (!card || (card.repetitions === 0 && !card.lastReviewedAt)) {
    return { label: 'جدید', tier: 'new' };
  }
  if (card.intervalDays >= 7 && card.repetitions >= 2) {
    return { label: 'تسلط کامل', tier: 'mastered' };
  }
  return { label: 'در حال تثبیت', tier: 'learning' };
}

export function previewNextIntervalFa(
  card: SRSCardState | undefined,
  rating: SRSRating,
): string {
  const simulated = reviewSRSCard(card, card?.vocabId ?? 'tmp', rating, 0);
  if (simulated.intervalDays === 0) return '۱۰ دقیقه';
  if (simulated.intervalDays === 1) return '۱ روز';
  return `${simulated.intervalDays} روز`;
}
