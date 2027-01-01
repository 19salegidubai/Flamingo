package com.flamingo.english.data.preferences

import android.content.Context
import androidx.datastore.preferences.core.booleanPreferencesKey
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.intPreferencesKey
import androidx.datastore.preferences.core.stringPreferencesKey
import androidx.datastore.preferences.preferencesDataStore
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.map

private val Context.flamingoDataStore by preferencesDataStore(name = "flamingo_preferences")

data class FlamingoSettings(
    val displayName: String = "زبان‌آموز فلامینگو",
    val currentLevel: String = "A1",
    val dailyGoalXp: Int = 60,
    val darkTheme: Boolean = true,
    val notificationsEnabled: Boolean = true,
    val proEntitled: Boolean = false
)

class FlamingoPreferences(private val context: Context) {
    private object Keys {
        val displayName = stringPreferencesKey("display_name")
        val currentLevel = stringPreferencesKey("current_level")
        val dailyGoalXp = intPreferencesKey("daily_goal_xp")
        val darkTheme = booleanPreferencesKey("dark_theme")
        val notificationsEnabled = booleanPreferencesKey("notifications_enabled")
        val proEntitled = booleanPreferencesKey("pro_entitled")
    }

    val settings: Flow<FlamingoSettings> = context.flamingoDataStore.data.map { p ->
        FlamingoSettings(
            displayName = p[Keys.displayName] ?: "زبان‌آموز فلامینگو",
            currentLevel = p[Keys.currentLevel] ?: "A1",
            dailyGoalXp = p[Keys.dailyGoalXp] ?: 60,
            darkTheme = p[Keys.darkTheme] ?: true,
            notificationsEnabled = p[Keys.notificationsEnabled] ?: true,
            proEntitled = p[Keys.proEntitled] ?: false
        )
    }

    suspend fun update(transform: (FlamingoSettings) -> FlamingoSettings) {
        context.flamingoDataStore.edit { p ->
            val current = FlamingoSettings(
                displayName = p[Keys.displayName] ?: "زبان‌آموز فلامینگو",
                currentLevel = p[Keys.currentLevel] ?: "A1",
                dailyGoalXp = p[Keys.dailyGoalXp] ?: 60,
                darkTheme = p[Keys.darkTheme] ?: true,
                notificationsEnabled = p[Keys.notificationsEnabled] ?: true,
                proEntitled = p[Keys.proEntitled] ?: false
            )
            val next = transform(current)
            p[Keys.displayName] = next.displayName
            p[Keys.currentLevel] = next.currentLevel
            p[Keys.dailyGoalXp] = next.dailyGoalXp.coerceIn(10, 500)
            p[Keys.darkTheme] = next.darkTheme
            p[Keys.notificationsEnabled] = next.notificationsEnabled
            p[Keys.proEntitled] = next.proEntitled
        }
    }
}
