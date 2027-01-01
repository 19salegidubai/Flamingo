package com.flamingo.english.domain.srs

import com.flamingo.english.data.local.VocabularyProgressEntity
import kotlin.math.max
import kotlin.math.roundToInt

enum class RecallRating { AGAIN, HARD, GOOD, EASY }

object SpacedRepetition {
    fun review(
        previous: VocabularyProgressEntity?,
        vocabId: String,
        rating: RecallRating,
        now: Long = System.currentTimeMillis()
    ): VocabularyProgressEntity {
        val old = previous ?: VocabularyProgressEntity(vocabId = vocabId)
        var interval = old.intervalDays
        var ease = old.easeFactor
        var repetitions = old.repetitions
        var lapses = old.lapses

        when (rating) {
            RecallRating.AGAIN -> {
                repetitions = 0
                lapses += 1
                interval = 0
                ease = max(1.3, ease - 0.2)
                return old.copy(
                    intervalDays = interval, easeFactor = ease,
                    repetitions = repetitions, lapses = lapses,
                    dueAt = now + 10 * 60 * 1000L, lastReviewedAt = now
                )
            }
            RecallRating.HARD -> {
                repetitions = max(1, repetitions + 1)
                interval = if (interval == 0) 1 else max(1, (interval * 1.2).roundToInt())
                ease = max(1.3, ease - 0.14)
            }
            RecallRating.GOOD -> {
                interval = when (repetitions) {
                    0 -> 1
                    1 -> 4
                    else -> max(2, (interval * ease).roundToInt())
                }
                repetitions += 1
            }
            RecallRating.EASY -> {
                interval = when (repetitions) {
                    0 -> 4
                    1 -> 7
                    else -> max(4, (interval * (ease + 0.15)).roundToInt())
                }
                ease += 0.15
                repetitions += 1
            }
        }
        return old.copy(
            intervalDays = interval,
            easeFactor = ease,
            repetitions = repetitions,
            lapses = lapses,
            dueAt = now + interval * 24 * 60 * 60 * 1000L,
            lastReviewedAt = now
        )
    }
}
