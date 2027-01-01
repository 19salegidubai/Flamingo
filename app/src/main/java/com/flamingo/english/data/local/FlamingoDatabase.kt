package com.flamingo.english.data.local

import android.content.Context
import androidx.room.Dao
import androidx.room.Database
import androidx.room.Entity
import androidx.room.Index
import androidx.room.Insert
import androidx.room.OnConflictStrategy
import androidx.room.PrimaryKey
import androidx.room.Query
import androidx.room.Room
import androidx.room.RoomDatabase
import kotlinx.coroutines.flow.Flow

@Entity(tableName = "lesson_progress", indices = [Index("lessonId", unique = true)])
data class LessonProgressEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val lessonId: String,
    val completedAt: Long,
    val earnedXp: Int
)

@Entity(tableName = "vocabulary_progress", indices = [Index("vocabId", unique = true)])
data class VocabularyProgressEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val vocabId: String,
    val isFavorite: Boolean = false,
    val intervalDays: Int = 0,
    val easeFactor: Double = 2.5,
    val repetitions: Int = 0,
    val lapses: Int = 0,
    val dueAt: Long = 0,
    val lastReviewedAt: Long = 0
)

@Entity(tableName = "practice_results")
data class PracticeResultEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val questionId: String,
    val isCorrect: Boolean,
    val answeredAt: Long,
    val earnedXp: Int
)

@Dao
interface FlamingoDao {
    @Query("SELECT * FROM lesson_progress ORDER BY completedAt DESC")
    fun observeCompletedLessons(): Flow<List<LessonProgressEntity>>

    @Query("SELECT COUNT(*) FROM lesson_progress")
    fun observeCompletedCount(): Flow<Int>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun saveLessonProgress(progress: LessonProgressEntity)

    @Query("SELECT * FROM vocabulary_progress WHERE vocabId = :id LIMIT 1")
    suspend fun getVocabularyProgress(id: String): VocabularyProgressEntity?

    @Query("SELECT * FROM vocabulary_progress WHERE dueAt <= :now ORDER BY dueAt ASC")
    fun observeDueVocabulary(now: Long): Flow<List<VocabularyProgressEntity>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun saveVocabularyProgress(progress: VocabularyProgressEntity)

    @Insert
    suspend fun savePracticeResult(result: PracticeResultEntity)

    @Query("SELECT SUM(earnedXp) FROM lesson_progress")
    fun observeLessonXp(): Flow<Int?>
}

@Database(
    entities = [LessonProgressEntity::class, VocabularyProgressEntity::class, PracticeResultEntity::class],
    version = 1,
    exportSchema = false
)
abstract class FlamingoDatabase : RoomDatabase() {
    abstract fun flamingoDao(): FlamingoDao

    companion object {
        @Volatile private var INSTANCE: FlamingoDatabase? = null

        fun getInstance(context: Context): FlamingoDatabase =
            INSTANCE ?: synchronized(this) {
                INSTANCE ?: Room.databaseBuilder(
                    context.applicationContext,
                    FlamingoDatabase::class.java,
                    "flamingo_learning.db"
                ).build().also { INSTANCE = it }
            }
    }
}
