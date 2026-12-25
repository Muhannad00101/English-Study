import "./style.css";

type Lesson = {
  id: number; title: string; en: string; group: string; duration: string;
  description: string; goals: string[]; words: { en: string; ar: string; sound: string }[];
  practice: string; question: string; choices: string[]; answer: string;
  source: string; sourceUrl: string; sourceStatus: string;
};

const lessons: Lesson[] = [
  {id:1,title:"الحروف الإنجليزية",en:"English Alphabet",group:"أساسيات النطق",duration:"20 دقيقة",description:"تعرّف على الحروف الإنجليزية من A إلى Z، وشكل الحرف الكبير والصغير وطريقة نطق اسم كل حرف.",goals:["التعرف على الحروف الإنجليزية الـ26.","التمييز بين الحروف الكبيرة والصغيرة.","تهجئة كلمات وأسماء قصيرة."],words:[{en:"A a",ar:"الحرف A",sound:"إيه"},{en:"B b",ar:"الحرف B",sound:"بي"},{en:"C c",ar:"الحرف C",sound:"سي"},{en:"D d",ar:"الحرف D",sound:"دي"}],practice:"اكتب الحروف الإنجليزية بالترتيب، ثم اقرأ اسم كل حرف بصوت واضح.",question:"كم عدد حروف الأبجدية الإنجليزية؟",choices:["24","26","28"],answer:"26",source:"ZAmericanEnglish – قناة تعليمية",sourceUrl:"https://www.youtube.com/watch?v=804e5iDYzSc",sourceStatus:"فيديو مباشر من قناة ZAmericanEnglish"},
  {id:2,title:"أصوات الحروف",en:"Letter Sounds",group:"أساسيات النطق",duration:"25 دقيقة",description:"افهم الفرق بين اسم الحرف والصوت الذي يصدره داخل الكلمة، وتعرّف على أصوات الحروف المتحركة والساكنة.",goals:["التمييز بين اسم الحرف وصوته.","التعرف على أصوات الحروف المتحركة.","سماع الصوت الأول في الكلمات البسيطة."],words:[{en:"Apple",ar:"تفاحة",sound:"أَ"},{en:"Ball",ar:"كرة",sound:"بْ"},{en:"Cat",ar:"قطة",sound:"كْ"}],practice:"انطق الكلمات Apple وBall وCat، وحدد الصوت الأول في كل كلمة.",question:"ما الصوت الأول في كلمة Ball؟",choices:["بْ","كْ","سْ"],answer:"بْ",source:"ZAmericanEnglish",sourceUrl:"https://www.youtube.com/watch?v=DTZAQ9B1yIU",sourceStatus:"فيديو مباشر من كورس الصوتيات"},
  {id:3,title:"التحيات",en:"Greetings",group:"المحادثة الأولى",duration:"15 دقيقة",description:"تعلّم كيف تبدأ محادثة بسيطة وتحيّي الآخرين في الصباح أو المساء.",goals:["استخدام التحيات اليومية.","اختيار التحية المناسبة للوقت.","الرد على التحية بطريقة طبيعية."],words:[{en:"Hello",ar:"مرحباً",sound:"هَلّو"},{en:"Good morning",ar:"صباح الخير",sound:"قود مورنينغ"},{en:"Good evening",ar:"مساء الخير",sound:"قود إيفنينغ"},{en:"Nice to meet you",ar:"سعيد بلقائك",sound:"نايس تو ميت يو"}],practice:"مثّل حواراً قصيراً: Hello! – Hi! How are you? – I'm fine, thank you.",question:"أي عبارة تعني صباح الخير؟",choices:["Good night","Good morning","Goodbye"],answer:"Good morning",source:"VOA Learning English – Let's Learn English",sourceUrl:"https://learningenglish.voanews.com/p/5644.html",sourceStatus:"المسار الرسمي للمبتدئين؛ اختر الدرس الأول"},
  {id:4,title:"التعريف بالنفس",en:"Introducing Yourself",group:"المحادثة الأولى",duration:"20 دقيقة",description:"تعلّم تقديم اسمك وبلدك ومعلومات بسيطة عن نفسك باستخدام جمل قصيرة.",goals:["قول الاسم باستخدام My name is.","ذكر بلدك باستخدام I am from.","السؤال عن اسم شخص آخر."],words:[{en:"My name is…",ar:"اسمي…",sound:"ماي نيم إز"},{en:"I am from…",ar:"أنا من…",sound:"آي آم فرَم"},{en:"How are you?",ar:"كيف حالك؟",sound:"هاو آر يو"}],practice:"اكتب ثلاث جمل: اسمك، بلدك، وكيف حالك اليوم.",question:"أكمل: My name ___ Ali.",choices:["am","is","are"],answer:"is",source:"VOA Learning English",sourceUrl:"https://learningenglish.voanews.com/p/5644.html",sourceStatus:"المسار الرسمي؛ تحديد الحلقة المطابقة قيد المراجعة"},
  {id:5,title:"تهجئة الاسم",en:"Spelling Your Name",group:"المحادثة الأولى",duration:"15 دقيقة",description:"تعلّم السؤال عن تهجئة الاسم وذكر الحروف واحداً تلو الآخر.",goals:["السؤال How do you spell your name?", "تهجئة الاسم بوضوح.","فهم أسماء الحروف عند سماعها."],words:[{en:"Spell",ar:"يتهجّى",sound:"سْبِل"},{en:"Letter",ar:"حرف",sound:"لِتَر"},{en:"How do you spell…?",ar:"كيف تتهجّى…؟",sound:"هاو دو يو سْبِل"}],practice:"تهجّ اسمك بالإنجليزية، ثم اطلب من شخص آخر تهجئة اسمه.",question:"ما معنى Spell؟",choices:["يكتب رقماً","يتهجّى كلمة","يقرأ قصة"],answer:"يتهجّى كلمة",source:"VOA Learning English",sourceUrl:"https://learningenglish.voanews.com/p/5644.html",sourceStatus:"المسار الرسمي؛ تحديد الحلقة المطابقة قيد المراجعة"},
  {id:6,title:"النطق الأساسي",en:"Basic Pronunciation",group:"أساسيات النطق",duration:"20 دقيقة",description:"تدرّب على الاستماع والتكرار، ووضوح مخارج الأصوات في الكلمات والعبارات القصيرة.",goals:["الاستماع قبل التكرار.","نطق الكلمات ببطء ووضوح.","ملاحظة اختلاف بعض الأصوات بين العربية والإنجليزية."],words:[{en:"Thank you",ar:"شكراً",sound:"ثانك يو"},{en:"Three",ar:"ثلاثة",sound:"ثري"},{en:"Very",ar:"جداً",sound:"ڤيري"}],practice:"استمع لعبارات قصيرة من مصدر الدرس، ثم سجّل صوتك وقارن النطق.",question:"ما أفضل طريقة للتدرب على النطق؟",choices:["التخمين دون استماع","الاستماع ثم التكرار","تجنب التحدث"],answer:"الاستماع ثم التكرار",source:"ZAmericanEnglish / VOA",sourceUrl:"https://www.youtube.com/@ZAmericanEnglish",sourceStatus:"مصدر عام؛ المقطع المحدد قيد المراجعة"},
  {id:7,title:"القراءة الأولى",en:"First Reading Practice",group:"القراءة",duration:"20 دقيقة",description:"ابدأ بقراءة كلمات إنجليزية قصيرة، واربط شكل الكلمة بأصوات الحروف التي تعلمتها.",goals:["قراءة كلمات مألوفة قصيرة.","تهجئة الكلمات حرفاً حرفاً.","التدرّب على القراءة بصوت مسموع."],words:[{en:"Cat",ar:"قطة",sound:"كات"},{en:"Pen",ar:"قلم",sound:"بِن"},{en:"Sun",ar:"شمس",sound:"سَن"}],practice:"اقرأ الكلمات الثلاث، ثم اكتب كل كلمة من الذاكرة.",question:"أي كلمة تعني شمس؟",choices:["Pen","Sun","Cat"],answer:"Sun",source:"ZAmericanEnglish",sourceUrl:"https://www.youtube.com/@ZAmericanEnglish",sourceStatus:"الفيديو المحدد قيد الاختيار"},
  {id:8,title:"الأرقام من 1 إلى 100",en:"Numbers 1–100",group:"المفردات الأساسية",duration:"20 دقيقة",description:"تعلّم الأرقام الأساسية وكيفية نطقها واستخدامها في مواقف الحياة اليومية.",goals:["عدّ الأرقام من 1 إلى 20.","التعرف على العشرات.","قراءة أرقام بسيطة."],words:[{en:"One",ar:"واحد",sound:"وَن"},{en:"Ten",ar:"عشرة",sound:"تِن"},{en:"Twenty",ar:"عشرون",sound:"توينتي"},{en:"One hundred",ar:"مئة",sound:"وَن هَندرد"}],practice:"اكتب عمرك ورقم هاتف تجريبياً بالأرقام الإنجليزية، ثم اقرأهما.",question:"ما الرقم الذي تعنيه كلمة Twenty؟",choices:["12","20","30"],answer:"20",source:"مصدر تعليمي للأرقام",sourceUrl:"https://www.youtube.com/results?search_query=English+numbers+1+to+100+beginner",sourceStatus:"بحث للوصول إلى فيديو مناسب؛ لم يعتمد فيديو فردي بعد"},
  {id:9,title:"أيام الأسبوع",en:"Days of the Week",group:"المفردات الأساسية",duration:"15 دقيقة",description:"تعرّف على أيام الأسبوع وترتيبها، واستخدمها للحديث عن المواعيد والروتين.",goals:["حفظ أسماء الأيام السبعة.","ترتيب أيام الأسبوع.","استخدام on مع اليوم عند ذكر موعد."],words:[{en:"Sunday",ar:"الأحد",sound:"سَنداي"},{en:"Monday",ar:"الاثنين",sound:"مَنداي"},{en:"Friday",ar:"الجمعة",sound:"فرايداي"}],practice:"اكتب جدول أسبوعك بالإنجليزية مستخدماً أسماء الأيام.",question:"أي كلمة تعني الجمعة؟",choices:["Friday","Tuesday","Sunday"],answer:"Friday",source:"engVid",sourceUrl:"https://www.engvid.com/english-lesson-browser/",sourceStatus:"صفحة الدروس؛ الفيديو الفردي قيد التحقق"},
  {id:10,title:"أشهر السنة",en:"Months of the Year",group:"المفردات الأساسية",duration:"15 دقيقة",description:"تعلّم أسماء الأشهر واستخدمها لذكر تاريخ ميلادك أو موعد مهم.",goals:["حفظ أسماء الأشهر.","ترتيب الأشهر خلال السنة.","ذكر الشهر في جملة بسيطة."],words:[{en:"January",ar:"يناير",sound:"جانيوَري"},{en:"April",ar:"أبريل",sound:"إيبْرِل"},{en:"December",ar:"ديسمبر",sound:"ديسِمبر"}],practice:"اكتب تاريخ ميلادك بالإنجليزية: الشهر ثم اليوم.",question:"أي شهر يأتي بعد March؟",choices:["May","April","June"],answer:"April",source:"engVid",sourceUrl:"https://www.engvid.com/english-lesson-browser/",sourceStatus:"صفحة الدروس؛ الفيديو الفردي قيد التحقق"},
  {id:11,title:"أفراد العائلة",en:"Family Members",group:"المفردات الأساسية",duration:"20 دقيقة",description:"تعلّم الكلمات الأساسية لأفراد العائلة، واستخدمها للتحدث عن أسرتك.",goals:["معرفة أسماء أفراد العائلة.","التمييز بين brother وsister.","تكوين جمل قصيرة عن الأسرة."],words:[{en:"Mother",ar:"أم",sound:"مَذَر"},{en:"Father",ar:"أب",sound:"فاذَر"},{en:"Brother",ar:"أخ",sound:"بْرَذَر"},{en:"Sister",ar:"أخت",sound:"سِستَر"}],practice:"اكتب أربع جمل قصيرة عن أفراد عائلتك.",question:"ما معنى Sister؟",choices:["أخ","أخت","أم"],answer:"أخت",source:"engVid",sourceUrl:"https://www.engvid.com/english-lesson-browser/",sourceStatus:"صفحة الدروس؛ الفيديو الفردي قيد التحقق"},
  {id:12,title:"الوظائف",en:"Jobs and Occupations",group:"المفردات الأساسية",duration:"20 دقيقة",description:"تعرّف على أسماء الوظائف الشائعة وكيفية السؤال عن مهنة الشخص.",goals:["حفظ أسماء وظائف شائعة.","السؤال What do you do?", "الإجابة بجملة I am a…"],words:[{en:"Teacher",ar:"معلّم",sound:"تيتشر"},{en:"Doctor",ar:"طبيب",sound:"دوكتر"},{en:"Engineer",ar:"مهندس",sound:"إنجنير"}],practice:"اكتب سؤالاً عن المهنة وثلاث إجابات مختلفة.",question:"ما معنى Engineer؟",choices:["مهندس","طبيب","معلّم"],answer:"مهندس",source:"مصدر إضافي",sourceUrl:"https://www.youtube.com/results?search_query=jobs+and+occupations+english+for+beginners",sourceStatus:"فيديو محدد قيد التحقق"},
  {id:13,title:"الدول والجنسيات",en:"Countries and Nationalities",group:"المفردات الأساسية",duration:"20 دقيقة",description:"تعلّم أسماء بعض الدول والجنسيات، وكيفية قول بلدك وجنسيتك.",goals:["التمييز بين اسم الدولة والجنسية.","استخدام I am from…", "التعريف ببلدك."],words:[{en:"Yemen",ar:"اليمن",sound:"يِمِن"},{en:"Saudi Arabia",ar:"السعودية",sound:"ساودي أريبيا"},{en:"Yemeni",ar:"يمني",sound:"يِمِني"}],practice:"اكتب جملتين: I am from… وI am… (nationality).",question:"ما الكلمة التي تعبّر عن الجنسية؟",choices:["Country","Nationality","City"],answer:"Nationality",source:"مصدر إضافي",sourceUrl:"https://www.youtube.com/results?search_query=countries+and+nationalities+english+beginner",sourceStatus:"فيديو محدد قيد التحقق"},
  {id:14,title:"الأشياء اليومية",en:"Everyday Objects",group:"المفردات الأساسية",duration:"20 دقيقة",description:"تعلّم أسماء أشياء تستخدمها يومياً في المنزل أو المدرسة، وتمرّن على وصف ما تملكه.",goals:["تسمية أشياء شائعة.","استخدام a وan بشكل تمهيدي.","تكوين جملة I have…"],words:[{en:"Book",ar:"كتاب",sound:"بُك"},{en:"Pen",ar:"قلم",sound:"بِن"},{en:"Bag",ar:"حقيبة",sound:"باغ"},{en:"Phone",ar:"هاتف",sound:"فون"}],practice:"اختر خمسة أشياء حولك وقل اسم كل واحد بالإنجليزية.",question:"ما معنى Book؟",choices:["حقيبة","كتاب","هاتف"],answer:"كتاب",source:"VOA Learning English",sourceUrl:"https://learningenglish.voanews.com/p/5644.html",sourceStatus:"المسار الرسمي؛ تحديد الحلقة المطابقة قيد المراجعة"},
  {id:15,title:"مراجعة الوحدة الأولى",en:"Unit 1 Review",group:"المراجعة",duration:"25 دقيقة",description:"راجع الحروف والتحيات والتعارف والأرقام والمفردات الأساسية قبل الانتقال إلى الوحدة التالية.",goals:["مراجعة الحروف والنطق.","إجراء حوار تعارف بسيط.","التأكد من إتقان مفردات الوحدة."],words:[{en:"Hello",ar:"مرحباً",sound:"هَلّو"},{en:"Name",ar:"اسم",sound:"نيم"},{en:"Family",ar:"عائلة",sound:"فاميلي"},{en:"Number",ar:"رقم",sound:"نَمبَر"}],practice:"أعد الدروس السابقة، ثم اختبر نفسك دون الرجوع إلى الشرح.",question:"أي جملة صحيحة للتعريف باسمك؟",choices:["My name is…","I name…","Me is name…"],answer:"My name is…",source:"VOA Learning English",sourceUrl:"https://learningenglish.voanews.com/p/5644.html",sourceStatus:"المسار الرسمي؛ اختبار المراجعة من إعداد English Study"}
];

const extraQuizQuestions: Record<number, { question: string; choices: string[]; answer: string }[]> = {
1:[{question:"أي حرف يأتي بعد C؟",choices:["B","D","E"],answer:"D"},{question:"أي شكل يمثل الحرف الصغير من G؟",choices:["g","Q","C"],answer:"g"}],
2:[{question:"أي كلمة تبدأ بصوت /م/؟",choices:["Moon","Sun","Fish"],answer:"Moon"},{question:"ما الصوت الأول في كلمة Cat؟",choices:["سْ","كْ","بْ"],answer:"كْ"}],
3:[{question:"ماذا تقول عند المغادرة؟",choices:["Goodbye","Good morning","Hello"],answer:"Goodbye"},{question:"أي عبارة تسأل بها عن الحال؟",choices:["How are you?","What is this?","How old?"],answer:"How are you?"}],
4:[{question:"أكمل: I ___ from Yemen.",choices:["is","am","are"],answer:"am"},{question:"كيف تسأل شخصاً عن اسمه؟",choices:["What is your name?","Where are you?","How old is it?"],answer:"What is your name?"}],
5:[{question:"أي سؤال يطلب تهجئة الاسم؟",choices:["How are you?","How do you spell your name?","Where are you from?"],answer:"How do you spell your name?"},{question:"ما معنى Letter؟",choices:["كلمة","حرف","جملة"],answer:"حرف"}],
6:[{question:"أي صوت في كلمة Three يحتاج وضع اللسان قرب الأسنان؟",choices:["th","v","b"],answer:"th"},{question:"ماذا تفعل بعد الاستماع إلى النطق؟",choices:["تكرر الكلمة","تتجاهلها","تغيّر حروفها"],answer:"تكرر الكلمة"}],
7:[{question:"أي كلمة تعني قلم؟",choices:["Sun","Pen","Cat"],answer:"Pen"},{question:"ما معنى Cat؟",choices:["قطة","شمس","قلم"],answer:"قطة"}],
8:[{question:"ما الرقم الذي يأتي بعد nineteen؟",choices:["Eighteen","Twenty","Thirty"],answer:"Twenty"},{question:"أي كلمة تعني عشرة؟",choices:["Ten","Twelve","Two"],answer:"Ten"}],
9:[{question:"أي يوم يأتي بعد Monday؟",choices:["Sunday","Tuesday","Friday"],answer:"Tuesday"},{question:"كم عدد أيام الأسبوع؟",choices:["خمسة","ستة","سبعة"],answer:"سبعة"}],
10:[{question:"ما أول شهر في السنة؟",choices:["January","March","December"],answer:"January"},{question:"أي شهر يأتي قبل December؟",choices:["October","November","September"],answer:"November"}],
11:[{question:"ما معنى Father؟",choices:["أب","أخ","جد"],answer:"أب"},{question:"ما الكلمة التي تعني أم؟",choices:["Sister","Mother","Daughter"],answer:"Mother"}],
12:[{question:"ما معنى Doctor؟",choices:["مهندس","طبيب","معلّم"],answer:"طبيب"},{question:"ما معنى Teacher؟",choices:["معلّم","طبيب","سائق"],answer:"معلّم"}],
13:[{question:"ما اسم الدولة باللغة الإنجليزية؟",choices:["Yemeni","Yemen","Nationality"],answer:"Yemen"},{question:"أكمل: I am ___ Saudi Arabia.",choices:["from","at","is"],answer:"from"}],
14:[{question:"ما معنى Bag؟",choices:["كتاب","حقيبة","هاتف"],answer:"حقيبة"},{question:"أي كلمة تبدأ بصوت متحرك؟",choices:["Book","Pen","Apple"],answer:"Apple"}],
15:[{question:"أي عبارة تسأل عن بلد الشخص؟",choices:["Where are you from?","How do you spell it?","Good night"],answer:"Where are you from?"},{question:"ما معنى Family؟",choices:["عائلة","رقم","اسم"],answer:"عائلة"}]
};

const app = document.querySelector<HTMLDivElement>("#app")!;
const STORAGE_KEY = "english-study-progress-v1";
let completed = new Set<number>(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"));
let activeLesson: number | null = null;
let searchTerm = "";
let selectedAnswers: Record<string,string> = {};
let checkedAnswers = new Set<string>();
const THEME_KEY = "english-study-theme-v1";
let theme: "light" | "dark" = (localStorage.getItem(THEME_KEY) as "light" | "dark") || "light";
function applyTheme() { document.documentElement.dataset.theme = theme; }

function playQuizSound(correct: boolean) {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    const ctx = new AudioContextClass(); const now = ctx.currentTime;
    const notes = correct ? [660,880] : [220,165];
    notes.forEach((frequency,index)=>{
      const osc=ctx.createOscillator(); const gain=ctx.createGain(); osc.type='sine';
      osc.frequency.setValueAtTime(frequency,now+index*0.13);
      gain.gain.setValueAtTime(0.0001,now+index*0.13);
      gain.gain.exponentialRampToValueAtTime(0.15,now+index*0.13+0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001,now+index*0.13+0.19);
      osc.connect(gain); gain.connect(ctx.destination); osc.start(now+index*0.13); osc.stop(now+index*0.13+0.2);
    });
    window.setTimeout(()=>ctx.close(),600);
  } catch { /* Sound is optional; text feedback remains available. */ }
}
function saveProgress() { localStorage.setItem(STORAGE_KEY, JSON.stringify([...completed])); }
function progressPercent() { return Math.round((completed.size / lessons.length) * 100); }
function render() {
  applyTheme();
  const filtered = lessons.filter(l => `${l.title} ${l.en} ${l.group}`.toLowerCase().includes(searchTerm.toLowerCase()));
  const current = lessons.find(l => l.id === activeLesson);
  app.innerHTML = `
  <div class="layout">
    <aside class="sidebar">
      <div class="brand"><div class="brand-logo">E</div><div><b>English Study</b><small>تعلّم الإنجليزية خطوة بخطوة</small></div></div>
      <div class="side-caption">مساحة التعلّم</div>
      <button class="nav-button ${activeLesson===null?'selected':''}" id="nav-home"><span>⌂</span> الرئيسية</button>
      <button class="nav-button ${activeLesson!==null?'selected':''}" id="nav-lessons"><span>▤</span> الدروس</button>
      <div class="sidebar-progress"><div class="progress-label"><span>تقدمك في A0</span><b>${progressPercent()}%</b></div><div class="progress-track"><i style="width:${progressPercent()}%"></i></div><small>${completed.size} من ${lessons.length} درساً مكتملًا</small></div>
      <div class="sidebar-note"><span>✦</span><div><b>استمر بالتعلّم</b><small>القليل يومياً يصنع فرقاً كبيراً.</small></div></div>
    </aside>
    <main class="main-area">
      <header class="topbar"><div class="breadcrumb">English Study <span>/</span> ${current ? current.title : 'الرئيسية'}</div><div class="topbar-actions"><button class="theme-toggle" id="theme-toggle" type="button" aria-label="${theme==='dark'?'تفعيل الوضع الفاتح':'تفعيل الوضع الداكن'}"><span>${theme==='dark'?'☀':'☾'}</span><b>${theme==='dark'?'الوضع الفاتح':'الوضع الداكن'}</b></button><div class="level-chip"><i></i> Beginner · A0</div></div></header>
      ${current ? lessonView(current) : homeView(filtered)}
      <section class="contact-section" id="contact-us"><details><summary>تواصل معنا <span>إرسال اقتراح أو ملاحظة</span></summary><form name="suggestions" method="POST" data-netlify="true" netlify-honeypot="bot-field" id="suggestion-form"><input type="hidden" name="form-name" value="suggestions"><p class="bot-field"><label>اترك هذا الحقل فارغاً <input name="bot-field" tabindex="-1" autocomplete="off"></label></p><label class="suggestion-label" for="suggestion-text">اقتراحك</label><textarea id="suggestion-text" name="suggestion" rows="4" minlength="5" maxlength="2000" required placeholder="اكتب اقتراحك أو ملاحظتك هنا..."></textarea><div class="suggestion-actions"><button class="secondary-button" type="submit">إرسال الاقتراح</button><span id="suggestion-status" role="status" aria-live="polite"></span></div></form></details></section><footer><b>English Study</b><span>مصادر الدروس الأصلية محفوظة لأصحابها · الشرح والتمارين من إعداد المنصة</span><small class="copyright">© 2026 Muhannad · جميع الحقوق محفوظة</small></footer>
    </main>
  </div>`;
  bindEvents();
}
function homeView(filtered: Lesson[]) {
  return `<section class="welcome-hero"><div class="hero-content"><span class="eyebrow">LEARN · PRACTICE · IMPROVE</span><h1>ابدأ رحلتك في الإنجليزية،<br><em>من الصفر إلى الثقة.</em></h1><p>منهج تأسيسي يجمع الشرح العربي والإنجليزي، والمفردات، والتطبيق والاختبارات.</p><button class="primary-button" id="jump-lessons">ابدأ التعلّم <span>←</span></button></div><div class="hero-visual"><div class="hero-ring ring-a"></div><div class="hero-ring ring-b"></div><div class="hero-book">A<span>ABC</span></div><div class="floating-tag tag-top">✦ Learn</div><div class="floating-tag tag-bottom">Practice · Repeat</div></div></section>
  <section class="overview-row"><div><span class="eyebrow dark">YOUR LEARNING JOURNEY</span><h2>مستواك الحالي: A0</h2><p>تأسيس اللغة الإنجليزية – أول 15 درساً</p></div><div class="overview-stat"><b>${completed.size}/${lessons.length}</b><small>دروس مكتملة</small></div><div class="overview-stat"><b>${progressPercent()}%</b><small>نسبة الإنجاز</small></div></section>
  <section class="lesson-section" id="lesson-list"><div class="section-title"><div><span class="eyebrow dark">A0 · BEGINNER</span><h2>الدروس التأسيسية</h2><p>اختر درساً للبدء أو تابع من حيث توقفت.</p></div><label class="search-box"><span>⌕</span><input id="lesson-search" placeholder="ابحث عن درس..." value="${escapeHtml(searchTerm)}" /></label></div>
  <div class="lesson-grid">${filtered.map(l=>`<article class="lesson-card ${completed.has(l.id)?'is-complete':''}"><div class="lesson-card-head"><span class="lesson-number">${String(l.id).padStart(2,'0')}</span><span class="lesson-duration">${l.duration}</span></div><span class="lesson-group">${l.group}</span><h3>${l.title}</h3><p class="lesson-en">${l.en}</p><p class="lesson-desc">${l.description}</p><button class="lesson-open" data-open="${l.id}">${completed.has(l.id)?'مراجعة الدرس':'ابدأ الدرس'} <span>←</span></button>${completed.has(l.id)?'<span class="done-mark">✓ مكتمل</span>':''}</article>`).join('') || '<div class="empty-state">لا توجد دروس تطابق بحثك.</div>'}</div></section>`;
}
function lessonVideoView(l: Lesson) {
  const words = l.words.slice(0, 4);
  const wordCards = words.map((w, i) => `<div class="motion-word motion-word-${i+1}"><b>${escapeHtml(w.en)}</b><span>${escapeHtml(w.ar)}</span><small>${escapeHtml(w.sound)}</small></div>`).join("");
  const focus = words[0] || {en:l.en,ar:l.title,sound:""};
  const second = words[1] || focus;
  const example = l.practice.length > 110 ? l.practice.slice(0,107)+"…" : l.practice;
  return `<article class="motion-lesson" aria-label="شرح مرئي متحرك لدرس ${escapeAttr(l.title)}">
    <div class="motion-topline"><span class="motion-kicker"><i></i> ENGLISH STUDY · VISUAL LESSON</span><span class="motion-duration">شرح تفاعلي قصير</span></div>
    <div class="motion-stage">
      <div class="motion-orbit orbit-one"></div><div class="motion-orbit orbit-two"></div><div class="motion-glow"></div>
      <div class="motion-scenes">
        <section class="motion-scene scene-one"><span class="motion-step">01 / INTRO</span><div class="motion-overline">LET'S LEARN ENGLISH</div><h2>${escapeHtml(l.title)}</h2><p>${escapeHtml(l.en)}</p><div class="motion-title-mark"><span></span><span></span><span></span></div><small>فكرة الدرس في دقائق</small></section>
        <section class="motion-scene scene-two"><span class="motion-step">02 / VOCABULARY</span><div class="motion-overline">WORDS TO REMEMBER</div><h2>كلمات أساسية</h2><div class="motion-words">${wordCards}</div></section>
        <section class="motion-scene scene-three"><span class="motion-step">03 / UNDERSTAND</span><div class="motion-overline">SEE THE DIFFERENCE</div><h2>اربط الكلمة بمعناها</h2><div class="motion-match"><div class="motion-match-card"><small>ENGLISH</small><b>${escapeHtml(focus.en)}</b></div><div class="motion-match-arrow">↔</div><div class="motion-match-card match-ar"><small>العربية</small><b>${escapeHtml(focus.ar)}</b></div></div><p class="motion-sound">النطق التقريبي: <strong>${escapeHtml(focus.sound)}</strong></p></section>
        <section class="motion-scene scene-four"><span class="motion-step">04 / PRACTICE</span><div class="motion-overline">YOUR TURN</div><h2>جرّب بنفسك</h2><div class="motion-example"><span>تطبيق الدرس</span><p>${escapeHtml(example)}</p></div><div class="motion-recap"><b>${escapeHtml(focus.en)}</b><span>+</span><b>${escapeHtml(second.en)}</b></div><small>أكمل التدريب والأسئلة بالأسفل</small></section>
      </div>
      <div class="motion-progress"><span></span></div><div class="motion-play-mark">ES<span>•</span></div>
    </div>
    <div class="motion-caption"><span>شرح مرئي من إعداد English Study</span><div class="motion-audio-controls"><button type="button" class="motion-audio-button" data-speech-play>▶ استمع للشرح</button><button type="button" class="motion-audio-stop" data-speech-stop>إيقاف الصوت</button><span class="motion-audio-status" data-speech-status aria-live="polite">شرح صوتي عربي مع نطق إنجليزي</span></div></div>
  </article>`;
}
function speakLesson(l: Lesson) {
  const synth = window.speechSynthesis;
  const status = document.querySelector<HTMLElement>("[data-speech-status]");
  if (!synth || typeof SpeechSynthesisUtterance === "undefined") { if (status) status.textContent = "المتصفح لا يدعم تشغيل الصوت."; return; }
  synth.cancel();
  const voices = synth.getVoices();
  const arVoice = voices.find(v => v.lang.toLowerCase().startsWith("ar-sa")) || voices.find(v => v.lang.toLowerCase().startsWith("ar"));
  const enVoice = voices.find(v => v.lang.toLowerCase().startsWith("en-us")) || voices.find(v => v.lang.toLowerCase().startsWith("en"));
  const queue: {text:string; lang:string; voice?:SpeechSynthesisVoice; rate:number}[] = [];
  queue.push({text:"أهلاً بك. في هذا الدرس سنتعلم " + l.title + ". باللغة الإنجليزية: " + l.en + ".",lang:"ar-SA",voice:arVoice,rate:0.92});
  queue.push({text:"لنستمع إلى أهم كلمات الدرس. كرر كل كلمة بعد سماعها.",lang:"ar-SA",voice:arVoice,rate:0.92});
  l.words.slice(0,4).forEach(word => { queue.push({text:word.en,lang:"en-US",voice:enVoice,rate:0.82}); queue.push({text:word.ar,lang:"ar-SA",voice:arVoice,rate:0.92}); });
  queue.push({text:"والآن حان وقت التطبيق. " + l.practice + " أحسنت. أعد الاستماع والتكرار حتى يتحسن نطقك.",lang:"ar-SA",voice:arVoice,rate:0.92});
  if (status) status.textContent = "الصوت يعمل الآن…";
  queue.forEach((part,index) => { const u = new SpeechSynthesisUtterance(part.text); u.lang=part.lang; u.rate=part.rate; if(part.voice)u.voice=part.voice; u.onend=()=>{if(index===queue.length-1 && status)status.textContent="انتهى الشرح الصوتي.";}; u.onerror=()=>{if(status)status.textContent="تعذّر تشغيل الصوت؛ جرّب مرة أخرى.";}; synth.speak(u); });
}
function lessonView(l: Lesson) {
  const quizQuestions = [{question:l.question, choices:l.choices, answer:l.answer}, ...(extraQuizQuestions[l.id] || [])];
  return `<section class="lesson-detail"><button class="back-button" id="back-home">→ العودة إلى الدروس</button><div class="detail-heading"><div><span class="eyebrow dark">LESSON ${String(l.id).padStart(2,'0')} · A0 BEGINNER</span><h1>${l.title}</h1><p class="english-title">${l.en} <span>· ${l.duration}</span></p></div><span class="detail-status ${completed.has(l.id)?'finished':''}">${completed.has(l.id)?'✓ مكتمل':'درس جديد'}</span></div>
  ${lessonVideoView(l)}
  <div class="detail-layout"><div class="detail-main"><article class="content-panel"><h2>عن الدرس</h2><p>${l.description}</p><h3>ماذا ستتعلم؟</h3><ul class="goal-list">${l.goals.map(g=>`<li>${g}</li>`).join('')}</ul></article>
  <article class="content-panel"><h2>المفردات الأساسية</h2><div class="vocab-grid">${l.words.map(w=>`<div class="vocab-item"><b>${w.en}</b><span>${w.ar}</span><small>النطق التقريبي: ${w.sound}</small></div>`).join('')}</div><p class="pronunciation-note">النطق المكتوب بالعربية تقريبي للمساعدة، والأفضل الاستماع إلى النطق الأصلي.</p></article>
  <article class="content-panel practice-panel"><h2>تدرّب بنفسك</h2><p>${l.practice}</p></article>
  <article class="content-panel quiz-panel"><span class="eyebrow dark">QUICK CHECK</span><h2>اختبر فهمك</h2><p>أجب عن الأسئلة الثلاثة، ويمكنك التحقق من كل إجابة بشكل مستقل.</p>${quizQuestions.map((q,i)=>{const key=l.id+'-'+i;const selected=selectedAnswers[key]||'';const checked=checkedAnswers.has(key);return `<div class="quiz-question-block"><p class="quiz-question">${i+1}. ${q.question}</p><div class="quiz-options">${q.choices.map(c=>`<button class="quiz-option ${selected===c?'chosen':''} ${checked&&c===q.answer?'correct':''} ${checked&&selected===c&&c!==q.answer?'incorrect':''}" data-choice="${escapeAttr(c)}" data-question="${key}" ${checked?'disabled aria-disabled="true"':''}>${c}</button>`).join('')}</div><div class="quiz-footer"><button class="secondary-button" data-check-question="${key}" ${!selected||checked?'disabled':''}>تحقق من الإجابة</button><span class="quiz-feedback">${checked?(selected===q.answer?'أحسنت! إجابة صحيحة.':'الإجابة الصحيحة: '+q.answer):''}</span></div></div>`}).join('')}</article></div>
  <aside class="detail-aside"><div class="completion-panel"><h3>إنهاء الدرس</h3><p>بعد قراءة الملخص وإكمال التدريب، علّم الدرس كمكتمل لحفظ تقدمك.</p><button class="complete-button" id="mark-complete">${completed.has(l.id)?'إلغاء إكمال الدرس':'✓ إكمال الدرس'}</button></div><div class="next-panel"><small>الدرس التالي</small><b>${lessons.find(x=>x.id===l.id+1)?.title || 'انتهت الوحدة'}</b><button id="next-lesson" ${l.id===lessons.length?'disabled':''}>التالي ←</button></div></aside></div></section>`;
}
function bindEvents() {
  const suggestionForm=document.querySelector<HTMLFormElement>('#suggestion-form');
  suggestionForm?.addEventListener('submit',async event=>{
    event.preventDefault();
    const form=suggestionForm;
    const status=document.querySelector<HTMLElement>('#suggestion-status');
    const submit=form.querySelector<HTMLButtonElement>('button[type="submit"]');
    if(!form.reportValidity()||!status||!submit)return;
    submit.disabled=true;status.textContent='جارٍ إرسال اقتراحك...';
    try{
      const data=new FormData(form);
      const body=new URLSearchParams();
      data.forEach((value,key)=>body.append(key,String(value)));
      const response=await fetch('/__forms.html',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:body.toString()});
      if(!response.ok)throw new Error('Submission failed');
      form.reset();status.textContent='شكراً لك! وصل اقتراحك بنجاح.';
    }catch{
      status.textContent='تعذّر الإرسال حالياً. حاول مرة أخرى لاحقاً.';
    }finally{submit.disabled=false;}
  });
  document.querySelector("#theme-toggle")?.addEventListener("click",()=>{theme=theme==='dark'?'light':'dark';localStorage.setItem(THEME_KEY,theme);render();});
  document.querySelector("[data-speech-play]")?.addEventListener("click",()=>{if(activeLesson!==null){const lesson=lessons.find(l=>l.id===activeLesson);if(lesson)speakLesson(lesson);}});
  document.querySelector("[data-speech-stop]")?.addEventListener("click",()=>{window.speechSynthesis?.cancel();const status=document.querySelector<HTMLElement>("[data-speech-status]");if(status)status.textContent="تم إيقاف الصوت.";});
  document.querySelector('#nav-home')?.addEventListener('click',()=>{activeLesson=null;selectedAnswers={};checkedAnswers.clear();render();});
  document.querySelector('#nav-lessons')?.addEventListener('click',()=>{activeLesson=null;selectedAnswers={};checkedAnswers.clear();render();document.querySelector('#lesson-list')?.scrollIntoView({behavior:'smooth'});});
  document.querySelector('#jump-lessons')?.addEventListener('click',()=>document.querySelector('#lesson-list')?.scrollIntoView({behavior:'smooth'}));
  document.querySelector('#back-home')?.addEventListener('click',()=>{activeLesson=null;selectedAnswers={};checkedAnswers.clear();render();});
  document.querySelectorAll<HTMLElement>('[data-open]').forEach(el=>el.addEventListener('click',()=>{activeLesson=Number(el.dataset.open);selectedAnswers={};checkedAnswers.clear();render();window.scrollTo({top:0,behavior:'smooth'});}));
  document.querySelector('#lesson-search')?.addEventListener('input',e=>{searchTerm=(e.target as HTMLInputElement).value;const pos=(e.target as HTMLInputElement).selectionStart;render();const input=document.querySelector<HTMLInputElement>('#lesson-search');input?.focus();input?.setSelectionRange(pos,pos);});
  document.querySelectorAll<HTMLButtonElement>('[data-choice]').forEach(el=>el.addEventListener('click',()=>{const key=el.dataset.question||'';if(!key||checkedAnswers.has(key))return;selectedAnswers[key]=el.dataset.choice||'';render();}));
  document.querySelectorAll<HTMLButtonElement>('[data-check-question]').forEach(el=>el.addEventListener('click',()=>{const key=el.dataset.checkQuestion||'';if(!key||!selectedAnswers[key]||checkedAnswers.has(key))return;const [lessonId,index]=key.split('-').map(Number);const lesson=lessons.find(l=>l.id===lessonId);const q=[{answer:lesson?.answer},...(extraQuizQuestions[lessonId]||[])][index];checkedAnswers.add(key);playQuizSound(selectedAnswers[key]===q?.answer);render();}));
  document.querySelector('#mark-complete')?.addEventListener('click',()=>{if(activeLesson===null)return;if(completed.has(activeLesson))completed.delete(activeLesson);else completed.add(activeLesson);saveProgress();render();});
  document.querySelector('#next-lesson')?.addEventListener('click',()=>{if(activeLesson!==null&&activeLesson<lessons.length){activeLesson++;selectedAnswers={};checkedAnswers.clear();render();window.scrollTo({top:0,behavior:'smooth'});}});
}
function escapeHtml(s:string){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]||c));}
function escapeAttr(s:string){return escapeHtml(s);}
render();
