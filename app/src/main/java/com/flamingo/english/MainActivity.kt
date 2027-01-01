package com.flamingo.english

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

private val Violet = Color(0xFF7654E8)
private enum class Tab(val title: String) { Home("خانه"), Learn("آموزش"), Practice("تمرین"), Progress("پیشرفت"), Profile("پروفایل") }
private data class Lesson(val title: String, val level: String, val detail: String)
private val lessons = listOf(
    Lesson("معرفی خود و احوال‌پرسی", "A1", "عبارت‌های پایه مکالمه"),
    Lesson("فعل to be", "A1", "ساخت جمله با am / is / are"),
    Lesson("زمان حال ساده", "A1", "عادت‌ها و برنامه روزانه"),
    Lesson("واژگان روزمره", "A1", "کلمات پرکاربرد"),
    Lesson("گذشته ساده", "A2", "صحبت درباره گذشته")
)

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val prefs = getSharedPreferences("flamingo_native", MODE_PRIVATE)
        setContent {
            var dark by remember { mutableStateOf(prefs.getBoolean("dark", true)) }
            var tab by remember { mutableStateOf(Tab.Home) }
            var xp by remember { mutableIntStateOf(prefs.getInt("xp", 0)) }
            var completed by remember { mutableIntStateOf(prefs.getInt("completed", 0)) }
            var pro by remember { mutableStateOf(false) }
            val scheme = if (dark) darkColorScheme(primary = Color(0xFFB7A5FF), secondary = Color(0xFF83D7D1), background = Color(0xFF090E1B), surface = Color(0xFF111A2B)) else lightColorScheme(primary = Violet, background = Color(0xFFF5F6FB))
            MaterialTheme(colorScheme = scheme) {
                Scaffold(
                    bottomBar = {
                        NavigationBar {
                            Tab.entries.forEach { item ->
                                val icon = when(item) {
                                    Tab.Home -> Icons.Default.Home
                                    Tab.Learn -> Icons.Default.MenuBook
                                    Tab.Practice -> Icons.Default.FitnessCenter
                                    Tab.Progress -> Icons.Default.BarChart
                                    Tab.Profile -> Icons.Default.Person
                                }
                                NavigationBarItem(selected = tab == item, onClick = { tab = item }, icon = { Icon(icon, null) }, label = { Text(item.title) })
                            }
                        }
                    }
                ) { padding ->
                    Column(Modifier.fillMaxSize().padding(padding)) {
                        Row(Modifier.fillMaxWidth().padding(horizontal = 18.dp, vertical = 10.dp), verticalAlignment = Alignment.CenterVertically) {
                            Text("🦩  فلامینگو", fontSize = 21.sp, fontWeight = FontWeight.Bold, modifier = Modifier.weight(1f))
                            TextButton(onClick = { pro = true }) { Text("Pro") }
                            IconButton(onClick = { dark = !dark; prefs.edit().putBoolean("dark", dark).apply() }) { Icon(Icons.Default.DarkMode, "پوسته") }
                        }
                        when(tab) {
                            Tab.Home -> HomePage(xp, completed, { tab = Tab.Learn }, { tab = Tab.Practice })
                            Tab.Learn -> LearnPage { completed++; xp += 20; prefs.edit().putInt("completed", completed).putInt("xp", xp).apply() }
                            Tab.Practice -> PracticePage { xp += 5; prefs.edit().putInt("xp", xp).apply() }
                            Tab.Progress -> SimplePage("پیشرفت", "امتیاز کل: " + xp + " XP\nدرس‌های تکمیل‌شده: " + completed)
                            Tab.Profile -> Column(Modifier.padding(18.dp)) {
                                Text("پروفایل و تنظیمات", fontSize = 23.sp, fontWeight = FontWeight.Bold)
                                Spacer(Modifier.height(18.dp))
                                Text("زبان‌آموز فلامینگو • سطح A1")
                                OutlinedButton(onClick = { dark = !dark; prefs.edit().putBoolean("dark", dark).apply() }) { Text("تغییر پوسته روشن / تیره") }
                                Button(onClick = { pro = true }) { Text("مشاهده اشتراک Pro") }
                            }
                        }
                    }
                }
                if(pro) AlertDialog(onDismissRequest = { pro = false }, title = { Text("فلامینگو Pro 🦩") }, text = { Text("اشتراک سه‌ماهه: ۳۹۹٬۰۰۰ تومان\nپرداخت واقعی هنوز به کافه‌بازار متصل نشده است.") }, confirmButton = { TextButton(onClick = { pro = false }) { Text("باشه") } })
            }
        }
    }
}

@Composable private fun HomePage(xp: Int, completed: Int, learn: () -> Unit, practice: () -> Unit) {
    Column(Modifier.fillMaxSize().padding(18.dp)) {
        Text("سلام، زبان‌آموز! 👋", fontSize = 24.sp, fontWeight = FontWeight.Bold)
        Text("امروز یک قدم به انگلیسی روان نزدیک‌تر شو.")
        Spacer(Modifier.height(18.dp))
        Card(shape = RoundedCornerShape(22.dp), colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.primaryContainer)) {
            Column(Modifier.fillMaxWidth().padding(20.dp)) {
                Text("مسیر یادگیری تو", fontSize = 19.sp, fontWeight = FontWeight.Bold)
                Text("با روزی ۱۵ دقیقه تمرین، پیشرفتت را بساز.")
                Button(onClick = learn, modifier = Modifier.fillMaxWidth()) { Text("ادامه یادگیری") }
            }
        }
        Spacer(Modifier.height(12.dp))
        Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
            Metric("امتیاز کل", xp.toString() + " XP", Modifier.weight(1f))
            Metric("درس‌های تمام‌شده", completed.toString(), Modifier.weight(1f))
        }
        Spacer(Modifier.height(12.dp))
        OutlinedButton(onClick = practice, modifier = Modifier.fillMaxWidth()) { Text("شروع تمرین سریع") }
    }
}

@Composable private fun LearnPage(onComplete: () -> Unit) {
    Column(Modifier.fillMaxSize().padding(18.dp)) {
        Text("مسیر آموزش", fontSize = 24.sp, fontWeight = FontWeight.Bold)
        Text("درس‌های پایه را به ترتیب پیش برو.")
        Spacer(Modifier.height(12.dp))
        LazyColumn(verticalArrangement = Arrangement.spacedBy(10.dp)) {
            items(lessons) { lesson ->
                Card(shape = RoundedCornerShape(16.dp)) {
                    Row(Modifier.fillMaxWidth().padding(14.dp), verticalAlignment = Alignment.CenterVertically) {
                        Column(Modifier.weight(1f)) {
                            Text(lesson.title, fontWeight = FontWeight.SemiBold)
                            Text(lesson.level + " • " + lesson.detail, fontSize = 12.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
                        }
                        Button(onClick = onComplete) { Text("اتمام") }
                    }
                }
            }
        }
    }
}

@Composable private fun PracticePage(onCorrect: () -> Unit) {
    var answer by remember { mutableIntStateOf(-1) }
    var checked by remember { mutableStateOf(false) }
    Column(Modifier.fillMaxSize().padding(18.dp)) {
        Text("تمرین روزانه", fontSize = 24.sp, fontWeight = FontWeight.Bold)
        Spacer(Modifier.height(14.dp))
        Card(shape = RoundedCornerShape(20.dp)) {
            Column(Modifier.padding(18.dp)) {
                Text("جای خالی را کامل کن:")
                Text("She ___ a student.", fontSize = 23.sp, fontWeight = FontWeight.Bold)
                listOf("am", "is", "are", "be").forEachIndexed { index, option ->
                    OutlinedButton(onClick = { answer = index; checked = false }, modifier = Modifier.fillMaxWidth()) { Text(if(answer == index) "✓  " + option else option) }
                }
                Button(onClick = { checked = true; if(answer == 1) onCorrect() }, enabled = answer >= 0, modifier = Modifier.fillMaxWidth()) { Text("بررسی پاسخ") }
                if(checked) Text(if(answer == 1) "آفرین! پاسخ درست است (+۵ XP)" else "پاسخ درست: is", color = if(answer == 1) Color(0xFF16A34A) else MaterialTheme.colorScheme.error)
            }
        }
    }
}

@Composable private fun SimplePage(title: String, body: String) {
    Column(Modifier.fillMaxSize().padding(18.dp)) { Text(title, fontSize = 24.sp, fontWeight = FontWeight.Bold); Spacer(Modifier.height(14.dp)); Text(body, lineHeight = 28.sp) }
}
@Composable private fun Metric(title: String, value: String, modifier: Modifier = Modifier) {
    Card(modifier, shape = RoundedCornerShape(18.dp)) { Column(Modifier.padding(16.dp)) { Text(title, fontSize = 12.sp); Spacer(Modifier.height(8.dp)); Text(value, fontSize = 22.sp, color = MaterialTheme.colorScheme.primary, fontWeight = FontWeight.Bold) } }
}
