package com.flamingo.english

// Native Android entry point (Kotlin + Jetpack Compose).
import android.os.Bundle
import android.speech.tts.TextToSpeech
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.clickable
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
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import java.util.Locale

private val Purple=Color(0xFF7654E8)
private enum class Page(val label:String){Home("خانه"),Learn("آموزش"),Words("واژگان"),Practice("تمرین"),Progress("پیشرفت"),Profile("پروفایل")}
private data class Lesson(val level:String,val title:String,val english:String,val detail:String,val example:String,val translation:String,val xp:Int,val pro:Boolean=false)
private data class Word(val word:String,val phonetic:String,val meaning:String,val example:String,val level:String)
private val lessonData=listOf(
Lesson("A1","واژگان کلیدی زندگی روزمره","Everyday Essentials","شش واژه پرکاربرد روزانه و مثال کاربردی","A good habit makes life better.","یک عادت خوب زندگی را بهتر می‌کند.",25),
Lesson("A1","ضمایر شخصی و فعل بودن","Personal Pronouns & Verb to be","ساخت جمله برای معرفی خود و دیگران","I am a student. She is my sister. They are ready.","من دانش‌آموز هستم. او خواهر من است. آن‌ها آماده‌اند.",25),
Lesson("A1","زمان حال ساده","Present Simple","بیان عادت‌ها و واقعیت‌ها؛ کاربرد do و does","I study every day. He works at a café.","من هر روز مطالعه می‌کنم. او در کافه کار می‌کند.",30),
Lesson("A1","درک شنیداری: سفارش در کافه","At the Coffee Shop","مکالمه سفارش نوشیدنی و غذا","Can I have a medium latte, please?","یک لاته متوسط لطفاً.",25),
Lesson("A1","خواندن: صبح آرام سارا","Sara’s Calm Morning","متن کوتاه و درک مطلب سطح A1","Sara wakes up at seven every morning.","سارا هر روز صبح ساعت هفت بیدار می‌شود.",25),
Lesson("A1","نوشتن: معرفی کوتاه خودت","Self Introduction","نوشتن سه جمله درباره خودت","Hello! My name is Amir. I live in Shiraz.","سلام! اسم من امیر است. در شیراز زندگی می‌کنم.",30),
Lesson("A2","حال استمراری و گذشته ساده","Present Continuous & Past Simple","تفاوت حال در جریان و اتفاق تمام‌شده","I am reading now. We visited Mashhad last summer.","الان در حال مطالعه‌ام. تابستان گذشته به مشهد سفر کردیم.",35),
Lesson("A2","واژگان سفر و تصمیم‌گیری","Travel & Decisions","لغات ضروری مسیرها و برنامه‌ریزی","Our schedule is flexible.","برنامه زمانی ما انعطاف‌پذیر است.",30),
Lesson("A2","زمان‌های آینده، حروف تعریف و حروف اضافه","Future, Articles & Prepositions","will، going to، a/an/the و in/on/at","Our class starts at 6 PM on Tuesday.","کلاس ما سه‌شنبه ساعت شش شروع می‌شود.",35),
Lesson("B1","افعال کمکی ناقص و ساختارهای جمله","Modal Verbs","کاربرد should، must، might و could","You should review older words every week.","بهتر است هر هفته واژه‌های قدیمی را مرور کنی.",40,true),
Lesson("B1","واژگان رشد فردی و محیط کار","Growth & Workplace","واژگان حرفه‌ای برای رشد و همکاری","Consistency creates achievement.","ثبات قدم باعث موفقیت می‌شود.",40,true),
Lesson("B2","واژگان تحلیل و مذاکره","Analysis & Negotiation","واژگان تحلیل، استدلال و مذاکره","A clear perspective improves decisions.","دیدگاه روشن تصمیم‌ها را بهتر می‌کند.",45,true),
Lesson("B2","درک شنیداری: بازخورد تیمی","Team Feedback","تمرین شنیدن بازخورد در محیط کار","Let's clarify the main priorities.","بیایید اولویت‌های اصلی را روشن کنیم.",45,true),
Lesson("C1","گرامر پیشرفته: وارونگی و تأکید","Advanced Grammar","ساختارهای پیشرفته برای تأکید","Rarely have I seen such dedication.","به‌ندرت چنین تعهدی دیده‌ام.",50,true),
Lesson("C1","واژگان بیان شیوا و ظریف","Nuanced Expression","انتخاب دقیق واژگان و ظرافت معنایی","The distinction is subtle but important.","این تفاوت ظریف اما مهم است.",50,true),
Lesson("C2","خواندن و واژگان سطح تسلط","Proficiency Reading","درک متن پیشرفته و واژگان سطح تسلط","A lucid explanation makes complex ideas accessible.","توضیح روشن، ایده‌های پیچیده را قابل فهم می‌کند.",60,true)
)
private val wordData=listOf(
Word("morning","/ˈmɔːrnɪŋ/","صبح","I study English every morning.","A1"),Word("friendly","/ˈfrendli/","دوستانه","She is very friendly.","A1"),Word("habit","/ˈhæbɪt/","عادت","Reading is a good habit.","A1"),Word("quiet","/ˈkwaɪət/","آرام، ساکت","This is a quiet room.","A1"),Word("borrow","/ˈbɑːroʊ/","قرض گرفتن","Can I borrow your book?","A1"),Word("healthy","/ˈhelθi/","سالم","Walking is healthy.","A1"),
Word("journey","/ˈdʒɜːrni/","سفر","The journey was long.","A2"),Word("improve","/ɪmˈpruːv/","بهبود دادن","Practice helps you improve.","A2"),Word("decision","/dɪˈsɪʒən/","تصمیم","It was a difficult decision.","A2"),Word("crowded","/ˈkraʊdɪd/","شلوغ","The bus is crowded.","A2"),Word("schedule","/ˈskedʒuːl/","برنامه زمانی","Check your schedule.","A2"),Word("patient","/ˈpeɪʃənt/","صبور","Be patient with yourself.","A2"),
Word("opportunity","/ˌɑːpərˈtuːnəti/","فرصت","This is a great opportunity.","B1"),Word("consistent","/kənˈsɪstənt/","با ثبات","Be consistent every day.","B1"),Word("reliable","/rɪˈlaɪəbl/","قابل اعتماد","He is reliable.","B1"),Word("hesitate","/ˈhezɪteɪt/","تردید کردن","Don't hesitate to ask.","B1"),Word("achievement","/əˈtʃiːvmənt/","دستاورد","Success is an achievement.","B1"),Word("perspective","/pərˈspektɪv/","دیدگاه","Try another perspective.","B2"),Word("resilient","/rɪˈzɪliənt/","تاب‌آور","A resilient team adapts.","B2"),Word("inevitable","/ɪnˈevɪtəbl/","اجتناب‌ناپذیر","Change is inevitable.","B2"),Word("clarify","/ˈklærɪfaɪ/","روشن کردن","Please clarify your point.","B2"),Word("nuance","/ˈnuːɑːns/","ظرافت معنایی","The word has a nuance.","C1"),Word("pragmatic","/præɡˈmætɪk/","عمل‌گرا","We need a pragmatic plan.","C1"),Word("articulate","/ɑːrˈtɪkjəleɪt/","شیوا بیان کردن","She can articulate ideas.","C1"),Word("ubiquitous","/juːˈbɪkwɪtəs/","همه‌جا حاضر","Smartphones are ubiquitous.","C2"),Word("lucid","/ˈluːsɪd/","روشن و قابل فهم","He gave a lucid answer.","C2")
)
private data class Question(val prompt:String,val options:List<String>,val correct:Int,val explanation:String)
private val quiz=listOf(
Question("She ___ a student.",listOf("am","is","are","be"),1,"برای She از is استفاده می‌کنیم."),
Question("He ___ to work every day.",listOf("go","goes","going","gone"),1,"در حال ساده برای سوم‌شخص مفرد به فعل s اضافه می‌شود."),
Question("They ___ playing football now.",listOf("is","am","are","be"),2,"حال استمراری با am/is/are ساخته می‌شود."),
Question("I ___ my friend yesterday.",listOf("visit","visits","visited","visiting"),2,"برای گذشته ساده از شکل گذشته فعل استفاده می‌کنیم."),
Question("You ___ review your vocabulary.",listOf("should","is","does","has"),0,"should برای توصیه استفاده می‌شود.")
)
class MainActivity:ComponentActivity(){
 override fun onCreate(savedInstanceState:Bundle?){super.onCreate(savedInstanceState)
 val p=getSharedPreferences("flamingo_native",MODE_PRIVATE)
 setContent{
 var dark by remember{mutableStateOf(p.getBoolean("dark",true))}
 var page by remember{mutableStateOf(Page.Home)}
 var xp by remember{mutableIntStateOf(p.getInt("xp",0))}
 var completed by remember{mutableStateOf(p.getStringSet("done",emptySet())!!.toSet())}
 var favorites by remember{mutableStateOf(p.getStringSet("favorites",emptySet())!!.toSet())}
 var name by remember{mutableStateOf(p.getString("name","زبان‌آموز")?:"زبان‌آموز")}
 var chosen by remember{mutableStateOf<Lesson?>(null)}
 var placement by remember{mutableStateOf(false)}
 var showProDialog by remember{mutableStateOf(false)}
 fun save(){p.edit().putBoolean("dark",dark).putInt("xp",xp).putStringSet("done",completed).putStringSet("favorites",favorites).putString("name",name).apply()}
 val scheme=if(dark)darkColorScheme(primary=Color(0xFFB7A5FF),secondary=Color(0xFF83D7D1),background=Color(0xFF090E1B),surface=Color(0xFF111A2B))else lightColorScheme(primary=Purple,background=Color(0xFFF5F6FB))
 MaterialTheme(colorScheme=scheme){
 Scaffold(bottomBar={NavigationBar{Page.entries.forEach{item->NavigationBarItem(selected=page==item,onClick={chosen=null;page=item},icon={Icon(when(item){Page.Home->Icons.Default.Home;Page.Learn->Icons.Default.MenuBook;Page.Words->Icons.Default.Translate;Page.Practice->Icons.Default.FitnessCenter;Page.Progress->Icons.Default.BarChart;Page.Profile->Icons.Default.Person},null)},label={Text(item.label)})}}}){pad->
 Column(Modifier.fillMaxSize().padding(pad)){
 Row(Modifier.fillMaxWidth().padding(horizontal=16.dp, vertical=8.dp),verticalAlignment=Alignment.CenterVertically){Text("🦩 فلامینگو",fontSize=21.sp,fontWeight=FontWeight.Bold,modifier=Modifier.weight(1f));Text(xp.toString()+" XP",color=MaterialTheme.colorScheme.primary);IconButton(onClick={dark=!dark;save()}){Icon(Icons.Default.DarkMode,"پوسته")}}
 if(chosen!=null)LessonScreen(chosen!!,completed.contains(chosen!!.title),onBack={chosen=null},onDone={if(!completed.contains(chosen!!.title)){completed=completed+chosen!!.title;xp+=chosen!!.xp;save()};chosen=null})
 else when(page){
 Page.Home->HomeScreen(name,xp,completed.size,{page=Page.Learn},{page=Page.Practice},{placement=true})
 Page.Learn->LearnScreen(completed,{chosen=it},{showProDialog=true})
 Page.Words->WordsScreen(favorites){w->favorites=if(favorites.contains(w.word))favorites-w.word else favorites+w.word;save()}
 Page.Practice->PracticeScreen{xp+=5;save()}
 Page.Progress->ProgressScreen(xp,completed.size)
 Page.Profile->ProfileScreen(name,{name=it;save()},dark,{dark=!dark;save()},{placement=true})
 }
 }
 }
 if(placement)PlacementScreen({placement=false},{level,score->p.edit().putString("level",level).putInt("placementScore",score).apply();placement=false})
 if(showProDialog) AlertDialog(onDismissRequest={showProDialog=false},title={Text("دسترسی فلامینگو Pro")},text={Text("این درس در بخش Pro قرار دارد. خرید اشتراک هنوز به پرداخت کافه‌بازار متصل نشده و در این نسخه امکان خرید فعال نیست.")},confirmButton={TextButton(onClick={showProDialog=false}){Text("متوجه شدم")}})
 }
 }
 }
}
@Composable private fun HomeScreen(name:String,xp:Int,done:Int,learn:()->Unit,practice:()->Unit,placement:()->Unit){
 LazyColumn(Modifier.fillMaxSize().padding(18.dp),verticalArrangement=Arrangement.spacedBy(14.dp)){
 item{Text("سلام، "+name+"! 👋",fontSize=25.sp,fontWeight=FontWeight.Bold);Text("امروز یک قدم به انگلیسی روان نزدیک‌تر شو.")}
 item{Card(shape=RoundedCornerShape(22.dp),colors=CardDefaults.cardColors(containerColor=MaterialTheme.colorScheme.primaryContainer)){Column(Modifier.fillMaxWidth().padding(20.dp)){Text("مسیر یادگیری تو",fontSize=20.sp,fontWeight=FontWeight.Bold);Text("از سطح A1 تا C2، قدم‌به‌قدم مهارتت را تقویت کن.");Button(onClick=learn,modifier=Modifier.fillMaxWidth()){Text("ادامه یادگیری")}}}}
 item{Row(horizontalArrangement=Arrangement.spacedBy(8.dp)){Metric("امتیاز کل",xp.toString(),Modifier.weight(1f));Metric("درس‌های کامل",done.toString(),Modifier.weight(1f))}}
 item{OutlinedButton(onClick=practice,modifier=Modifier.fillMaxWidth()){Text("تمرین سریع")}}
 item{OutlinedButton(onClick=placement,modifier=Modifier.fillMaxWidth()){Text("آزمون تعیین سطح")}}
 item{Text("شش سطح استاندارد CEFR: A1 تا C2",fontWeight=FontWeight.Bold)}
 }
}
@Composable private fun LearnScreen(done:Set<String>,open:(Lesson)->Unit,onLocked:()->Unit){
 var level by remember{mutableStateOf("همه")}
 Column(Modifier.fillMaxSize().padding(14.dp)){
 Text("مسیر آموزش",fontSize=24.sp,fontWeight=FontWeight.Bold);Text("درس‌های واقعی و طبقه‌بندی‌شده")
 Row(horizontalArrangement=Arrangement.spacedBy(4.dp)){listOf("همه","A1","A2","B1","B2","C1","C2").forEach{FilterChip(selected=level==it,onClick={level=it},label={Text(it)})}}
 LazyColumn(verticalArrangement=Arrangement.spacedBy(9.dp)){items(lessonData.filter{level=="همه"||it.level==level}){l->Card(Modifier.fillMaxWidth().clickable{if(l.pro)onLocked() else open(l)},shape=RoundedCornerShape(16.dp)){Row(Modifier.padding(14.dp),verticalAlignment=Alignment.CenterVertically){Column(Modifier.weight(1f)){Text(l.title,fontWeight=FontWeight.SemiBold);Text(l.level+" • "+l.english,fontSize=12.sp,color=MaterialTheme.colorScheme.onSurfaceVariant);Text(if(done.contains(l.title))"تکمیل شده ✓" else if(l.pro)"Pro · پیشرفته" else "رایگان",color=MaterialTheme.colorScheme.primary,fontSize=12.sp)}};Icon(Icons.Default.ChevronRight,null)}}}
 }
}
@Composable private fun LessonScreen(l:Lesson,done:Boolean,onBack:()->Unit,onDone:()->Unit){
 var answer by remember{mutableIntStateOf(-1)};var checked by remember{mutableStateOf(false)}
 val q=quiz[(lessonData.indexOf(l).coerceAtLeast(0))%quiz.size]
 Column(Modifier.fillMaxSize().padding(18.dp)){
 TextButton(onClick=onBack){Text("← بازگشت")}
 LazyColumn(verticalArrangement=Arrangement.spacedBy(12.dp)){
 item{Text(l.level+" • "+l.english,color=MaterialTheme.colorScheme.primary);Text(l.title,fontSize=24.sp,fontWeight=FontWeight.Bold);Text(l.detail)}
 item{Card(shape=RoundedCornerShape(18.dp)){Column(Modifier.padding(16.dp)){Text("آموزش و مثال",fontWeight=FontWeight.Bold);Text(l.example,fontSize=18.sp,fontWeight=FontWeight.SemiBold);Text(l.translation,color=MaterialTheme.colorScheme.onSurfaceVariant);Text("مثال را با صدای بلند بخوان و ساختار جمله را بررسی کن.")}}}
 item{Card(shape=RoundedCornerShape(18.dp)){Column(Modifier.padding(16.dp)){Text("آزمون کوتاه",fontWeight=FontWeight.Bold);Text(q.prompt,fontSize=20.sp);q.options.forEachIndexed{i,s->Row(Modifier.fillMaxWidth().clickable{answer=i;checked=false}.padding(4.dp),verticalAlignment=Alignment.CenterVertically){RadioButton(selected=answer==i,onClick={answer=i;checked=false});Text(s)}};Button(onClick={checked=true},enabled=answer>=0){Text("بررسی")};if(checked)Text(if(answer==q.correct)"آفرین! "+q.explanation else "پاسخ صحیح: "+q.options[q.correct])}}}
 item{Button(onClick=onDone,enabled=!done,modifier=Modifier.fillMaxWidth()){Text(if(done)"درس تکمیل شده" else "تکمیل درس و دریافت "+l.xp+" XP")}}
 }
 }
}
@Composable private fun WordsScreen(favorites:Set<String>,toggle:(Word)->Unit){
 var query by remember{mutableStateOf("")};var level by remember{mutableStateOf("همه")}
 val context=LocalContext.current
 var speechReady by remember{mutableStateOf(false)}
 val speech= remember { TextToSpeech(context) { status -> speechReady = status==TextToSpeech.SUCCESS } }
 DisposableEffect(speech){onDispose{speech.stop();speech.shutdown()}}
 LaunchedEffect(speechReady){if(speechReady)speech.language=Locale.US}
 Column(Modifier.fillMaxSize().padding(14.dp)){Text("بانک واژگان",fontSize=24.sp,fontWeight=FontWeight.Bold);OutlinedTextField(query,{query=it},label={Text("جست‌وجوی واژه یا معنی")},modifier=Modifier.fillMaxWidth());Row{listOf("همه","A1","A2","B1","B2","C1","C2").forEach{FilterChip(selected=level==it,onClick={level=it},label={Text(it)})}}
 LazyColumn(verticalArrangement=Arrangement.spacedBy(8.dp)){items(wordData.filter{(level=="همه"||it.level==level)&&(it.word.contains(query,true)||it.meaning.contains(query))}){w->Card(shape=RoundedCornerShape(15.dp)){Row(Modifier.fillMaxWidth().padding(12.dp),verticalAlignment=Alignment.CenterVertically){Column(Modifier.weight(1f)){Text(w.word,fontSize=19.sp,fontWeight=FontWeight.Bold);Text(w.phonetic+" • "+w.meaning);Text(w.example,fontSize=13.sp,color=MaterialTheme.colorScheme.onSurfaceVariant)};IconButton(onClick={if(speechReady)speech.speak(w.word,TextToSpeech.QUEUE_FLUSH,null,"flamingo_${w.word}")}){Icon(Icons.Default.VolumeUp,"شنیدن تلفظ")};IconButton(onClick={toggle(w)}){Icon(if(favorites.contains(w.word))Icons.Default.Favorite else Icons.Default.FavoriteBorder,"نشان‌کردن")}}}}}
 }
}
@Composable private fun PracticeScreen(onCorrect:()->Unit){
 var index by remember{mutableIntStateOf(0)};var answer by remember{mutableIntStateOf(-1)};var checked by remember{mutableStateOf(false)}
 val q=quiz[index%quiz.size]
 Column(Modifier.fillMaxSize().padding(18.dp),verticalArrangement=Arrangement.spacedBy(12.dp)){Text("تمرین روزانه",fontSize=24.sp,fontWeight=FontWeight.Bold);Text("سؤال "+(index+1));Card(shape=RoundedCornerShape(20.dp)){Column(Modifier.padding(18.dp)){Text(q.prompt,fontSize=23.sp,fontWeight=FontWeight.Bold);q.options.forEachIndexed{i,s->Row(Modifier.fillMaxWidth().clickable{answer=i;checked=false},verticalAlignment=Alignment.CenterVertically){RadioButton(selected=answer==i,onClick={answer=i;checked=false});Text(s)}};Button(onClick={checked=true},enabled=answer>=0){Text("بررسی پاسخ")};if(checked){val right=answer==q.correct;Text(if(right)"درست است! +۵ XP" else "پاسخ درست: "+q.options[q.correct],color=if(right)Color(0xFF16A34A)else MaterialTheme.colorScheme.error);Button(onClick={if(right)onCorrect();index++;answer=-1;checked=false}){Text("سؤال بعدی")}}}}}
}
@Composable private fun ProgressScreen(xp:Int,done:Int){
 Column(Modifier.fillMaxSize().padding(18.dp),verticalArrangement=Arrangement.spacedBy(14.dp)){Text("گزارش پیشرفت",fontSize=24.sp,fontWeight=FontWeight.Bold);Row(horizontalArrangement=Arrangement.spacedBy(8.dp)){Metric("XP کل",xp.toString(),Modifier.weight(1f));Metric("درس کامل",done.toString(),Modifier.weight(1f))};Text("پیشرفت مسیر درس‌ها");LinearProgressIndicator(progress={done.toFloat()/lessonData.size},modifier=Modifier.fillMaxWidth());Text(done.toString()+" از "+lessonData.size+" درس تکمیل شده");Text("سطوح آموزشی: A1 · A2 · B1 · B2 · C1 · C2");Text("اطلاعات پیشرفت روی همین دستگاه ذخیره می‌شود.")}
}
@Composable private fun ProfileScreen(name:String,onName:(String)->Unit,dark:Boolean,toggle:()->Unit,placement:()->Unit){
 Column(Modifier.fillMaxSize().padding(18.dp),verticalArrangement=Arrangement.spacedBy(14.dp)){Text("پروفایل و تنظیمات",fontSize=24.sp,fontWeight=FontWeight.Bold);OutlinedTextField(name,onName,label={Text("نام نمایشی")},modifier=Modifier.fillMaxWidth());OutlinedButton(onClick=toggle,modifier=Modifier.fillMaxWidth()){Text(if(dark)"پوسته روشن" else "پوسته تیره")};OutlinedButton(onClick=placement,modifier=Modifier.fillMaxWidth()){Text("آزمون تعیین سطح")};Text("نسخه آفلاین · داده‌ها روی دستگاه ذخیره می‌شوند.");Text("خرید و پرداخت در این نسخه فعال نیست.")}
}
@Composable private fun PlacementScreen(close:()->Unit,finish:(String,Int)->Unit){
 val qs=listOf(Question("I ___ from Iran.",listOf("is","am","are"),1,""),Question("She ___ coffee every morning.",listOf("drink","drinks","drinking"),1,""),Question("If I had time, I ___ travel.",listOf("will","would","can"),1,""),Question("The report ___ before the meeting.",listOf("completed","was completed","has complete"),1,""),Question("Lucid means:",listOf("unclear","clear","common"),1,""))
 var index by remember{mutableIntStateOf(0)};var score by remember{mutableIntStateOf(0)};var answer by remember{mutableIntStateOf(-1)}
 AlertDialog(onDismissRequest=close,title={Text("آزمون تعیین سطح "+(index+1)+"/5")},text={Column{Text(qs[index].prompt);qs[index].options.forEachIndexed{i,s->Row(verticalAlignment=Alignment.CenterVertically){RadioButton(selected=answer==i,onClick={answer=i});Text(s)}}}},confirmButton={TextButton(enabled=answer>=0,onClick={if(answer==qs[index].correct)score++;if(index==4)finish(when(score){0,1->"A1";2->"A2";3->"B1";4->"B2";else->"C1"},score)else{index++;answer=-1}}){Text(if(index==4)"پایان" else "بعدی")}},dismissButton={TextButton(onClick=close){Text("انصراف")}})
}
@Composable private fun Metric(title:String,value:String,modifier:Modifier=Modifier){Card(modifier,shape=RoundedCornerShape(16.dp)){Column(Modifier.padding(12.dp)){Text(title,fontSize=11.sp);Spacer(Modifier.height(6.dp));Text(value,fontSize=21.sp,color=MaterialTheme.colorScheme.primary,fontWeight=FontWeight.Bold)}}}
