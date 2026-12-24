/* ===== داده‌های برنامه ===== */

// ویدیوها از سایت فیتامین (fitamin.ir) گرفته شده‌اند
const V = {
  gobletSquat:   "https://fitamin.ir/mag/wp-content/uploads/2022/08/1.mp4",
  bulgarianLunge: "https://fitamin.ir/mag/wp-content/uploads/2022/02/%D9%84%D8%A7%D9%86%DA%AF-%D8%A8%D9%84%D8%BA%D8%A7%D8%B1%DB%8C-%D8%AF%D9%85%D8%A8%D9%84.mp4",
  sideRaise:     "https://fitamin.ir/mag/wp-content/uploads/2021/10/%D9%86%D8%B4%D8%B1-%D8%AC%D8%A7%D9%86%D8%A8-%D8%AF%D9%85%D8%A8%D9%84.mp4",
  tricepsOver:   "https://fitamin.ir/mag/wp-content/uploads/2022/11/15.mp4",
  deadBug:       "https://fitamin.ir/mag/wp-content/uploads/2021/11/%D8%B3%DA%AF-%D9%BE%D8%B1%D9%86%D8%AF%D9%87.mp4",
  plankTap:      "https://fitamin.ir/mag/wp-content/uploads/2021/10/%D9%BE%D9%84%D8%A7%D9%86%DA%A9-%D8%AC%DA%A9-%D9%88-%D9%84%D9%85%D8%B3-%D8%B3%D8%B1%D8%B4%D8%A7%D9%86%D9%87-%D8%B2%D8%A7%D9%86%D9%88-%D8%AE%D9%85.mp4",
  hipThrust:     "https://fitamin.ir/mag/wp-content/uploads/2022/11/3-1.mp4",
  sideLegRaise:  "https://fitamin.ir/mag/wp-content/uploads/2023/01/2.mp4",
  romanianDL:    "https://fitamin.ir/mag/wp-content/uploads/2021/11/%D8%AF%D8%AF%D9%84%DB%8C%D9%81%D8%AA-%D8%AF%D9%85%D8%A8%D9%84.mp4",
  fireHydrant:   "https://fitamin.ir/mag/wp-content/uploads/2023/01/5.mp4",
  bentRow:       "https://fitamin.ir/mag/wp-content/uploads/2021/10/%D8%B2%DB%8C%D8%B1%D8%A8%D8%BA%D9%84-%D8%AE%D9%85-%D8%AF%D9%85%D8%A8%D9%84-%D8%AA%DA%A9%D8%B1%D9%88%DB%8C-%D9%86%DB%8C%D9%85%DA%A9%D8%AA.mp4",
  reverseCrunch: "https://fitamin.ir/mag/wp-content/uploads/2021/09/%DA%A9%D8%B1%D8%A7%D9%86%DA%86-%D9%85%D8%B9%DA%A9%D9%88%D8%B3.mp4",
};

const P = { // صفحه اصلی حرکت در فیتامین
  gobletSquat:   "https://fitamin.ir/mag/movement/%DA%AF%D8%A7%D8%A8%D9%84%D8%AA-%D8%A7%D8%B3%DA%A9%D9%88%D8%A7%D8%AA/",
  bulgarianLunge:"https://fitamin.ir/mag/movement/%D9%84%D8%A7%D9%86%DA%AF-%D8%A8%D9%84%D8%BA%D8%A7%D8%B1%DB%8C-%D8%AF%D9%85%D8%A8%D9%84/",
  sideRaise:     "https://fitamin.ir/mag/movement/%D9%86%D8%B4%D8%B1-%D8%AC%D8%A7%D9%86%D8%A8-%D8%AF%D9%85%D8%A8%D9%84/",
  tricepsOver:   "https://fitamin.ir/mag/movement/%D9%BE%D8%B4%D8%AA-%D8%A8%D8%A7%D8%B2%D9%88-%D8%AF%D9%85%D8%A8%D9%84-%D8%A7%DB%8C%D8%B3%D8%A7%D8%AF%D9%87/",
  deadBug:       "https://fitamin.ir/mag/movement/%D8%B3%DA%AF-%D9%BE%D8%B1%D9%86%D8%AF%D9%87/",
  plankTap:      "https://fitamin.ir/mag/movement/%D9%BE%D9%84%D8%A7%D9%86%DA%A9-%D8%AC%DA%A9-%D9%88-%D9%84%D9%85%D8%B3-%D8%B3%D8%B1%D8%B4%D8%A7%D9%86%D9%87-%D8%B2%D8%A7%D9%86%D9%88-%D8%AE%D9%85/",
  hipThrust:     "https://fitamin.ir/mag/movement/%D9%87%DB%8C%D9%BE-%D8%AA%D8%B1%D8%A7%D8%B3%D8%AA-%D8%AF%D9%85%D8%A8%D9%84/",
  sideLegRaise:  "https://fitamin.ir/mag/movement/%D8%A8%D8%A7%D8%B2%DA%A9%D8%B1%D8%AF%D9%86-%D9%BE%D8%A7-%D8%AF%D8%B1%D8%AD%D8%A7%D9%84%D8%AA-%D8%AE%D9%88%D8%A7%D8%A8%DB%8C%D8%AF%D9%87-%D8%A8%D9%87-%D9%BE%D9%87%D9%84%D9%88/",
  romanianDL:    "https://fitamin.ir/mag/movement/%D8%AF%D8%AF%D9%84%DB%8C%D9%81%D8%AA-%D8%AF%D9%85%D8%A8%D9%84/",
  fireHydrant:   "https://fitamin.ir/mag/movement/%DA%A9%DB%8C%DA%A9-%D8%A8%DA%A9-%D9%85%D8%AF%D9%86%DB%8C-%D9%BE%D8%A7-%D8%AE%D9%85/",
  bentRow:       "https://fitamin.ir/mag/movement/%D8%B2%DB%8C%D8%B1%D8%A8%D8%BA%D9%84-%D8%AE%D9%85-%D8%AF%D9%85%D8%A8%D9%84-%D8%AA%DA%A9-%D8%B1%D9%88%DB%8C-%D9%86%DB%8C%D9%85%DA%A9%D8%AA/",
  reverseCrunch: "https://fitamin.ir/mag/movement/%DA%A9%D8%B1%D8%A7%D9%86%DA%86-%D9%85%D8%B9%DA%A9%D9%88%D8%B3/",
};

// ویدیوهای گرم کردن
const W = {
  jog:      "https://fitamin.ir/mag/wp-content/uploads/2021/09/%D8%AC.mp4",
  shoulder: "https://fitamin.ir/mag/wp-content/uploads/2022/12/2.mp4",
  hip:      "https://fitamin.ir/mag/wp-content/uploads/2023/02/15.mp4",
  squat:    "https://fitamin.ir/mag/wp-content/uploads/2021/11/%D8%A7%D8%B3%DA%A9%D9%88%D8%A7%D8%AA.mp4",
  jack:     "https://fitamin.ir/mag/wp-content/uploads/2023/01/12-1.mp4",
  lunge:    "https://fitamin.ir/mag/wp-content/uploads/2022/02/%D9%84%D8%A7%D9%86%DA%AF-%D8%A8%D9%87-%D8%B9%D9%82%D8%A8-%D8%B2%D8%A7%D9%86%D9%88-%D8%A8%D9%84%D9%86%D8%AF.mp4",
};

const PW = {
  jog:      "https://fitamin.ir/mag/movement/%D8%AC%D8%A7%DA%AF%DB%8C%D9%86%DA%AF/",
  shoulder: "https://fitamin.ir/mag/movement/%DA%86%D8%B1%D8%AE%D8%B4-%D8%AF%D9%88%D8%B1%D8%A7%D9%86%DB%8C-%D8%B4%D8%A7%D9%86%D9%87/",
  hip:      "https://fitamin.ir/mag/movement/%DA%86%D8%B1%D8%AE%D8%B4-%D9%84%DA%AF%D9%86-%D8%A8%D9%87-%D8%A8%DB%8C%D8%B1%D9%88%D9%86-%D9%BE%D8%A7-%D8%AE%D9%85-%D9%85%D8%B9%DA%A9%D9%88%D8%B3/",
  squat:    "https://fitamin.ir/mag/movement/%D8%A7%D8%B3%DA%A9%D9%88%D8%A7%D8%AA/",
  jack:     "https://fitamin.ir/mag/movement/%D8%A8%D8%A7%D8%B2-%D9%88-%D8%A8%D8%B3%D8%AA%D9%87-%DA%A9%D8%B1%D8%AF%D9%86-%D9%BE%D8%A7%D9%87%D8%A7-%D9%88-%D8%AC%D8%A7%D9%85%D9%BE-%D8%B2%D8%A7%D9%86%D9%88-%D8%A8%D9%84%D9%86%D8%AF-%D8%AC%D9%81",
  lunge:    "https://fitamin.ir/mag/movement/%D9%84%D8%A7%D9%86%DA%AF-%D8%A8%D9%87-%D8%B9%D9%82%D8%A8-%D8%B2%D8%A7%D9%86%D9%88-%D8%A8%D9%84%D9%86%D8%AF/",
};

// ۷ حرکت گرم کردن (حدود ۷ دقیقه)
const warmup = [
  { name: "راه رفتن سریع درجا", sets: "۱ دقیقه",
    note: "گام‌های کوتاه و سریع؛ آرنج‌ها کمی خم باشند.",
    video: W.jog, page: PW.jog },
  { name: "چرخش آرام شانه‌ها و دست‌ها", sets: "۱ دقیقه",
    note: "شانه‌ها را به عقب و جلو به آرامی چرخش بده.",
    video: W.shoulder, page: PW.shoulder },
  { name: "چرخش کنترل‌شده لگن و مچ پا", sets: "۱ دقیقه",
    note: "هر طرف را چند بار آرام بچرخان؛ حرکت نباید درد داشته باشد.",
    video: W.hip, page: PW.hip },
  { name: "اسکوات بدون وزنه", sets: "۱۰ تکرار",
    note: "زانوها هم‌جهت پنجه پا؛ باسن عقب برود و کمر صاف بماند.",
    video: W.squat, page: PW.squat },
  { name: "باز و بسته کردن پاها", sets: "۳۰ ثانیه",
    note: "حرکت سبک و پرشی؛ روی پنجه پا بیا بالا.",
    video: W.jack, page: PW.jack },
  { name: "لانج عقب سبک", sets: "۶ تکرار هر پا",
    note: "قدم به عقب آرام؛ زانوی جلویی پشت پنجه نیاید.",
    video: W.lunge, page: PW.lunge },
  { name: "راه رفتن درجا و حرکات پویای سبک", sets: "باقی زمان",
    note: "تا جایی که بدن گرم شود ادامه بده؛ خستگی ممنوع.",
    video: W.jog, page: PW.jog },
];

// جلسه اول | یکشنبه — ران، سرشانه، پشت بازو و شکم
const sessionA = [
  { name: "اسکوات گابلت با دمبل", sets: "۲ ست × ۱۲ تکرار",
    note: "ابتدا با دمبل ۳ کیلویی یا بدون وزنه شروع کن. زانوها هم‌جهت پنجه پا باشند.",
    video: V.gobletSquat, page: P.gobletSquat },
  { name: "لانج بلغاری یا لانج عقب", sets: "۲ ست × ۸ تکرار هر پا",
    note: "اگر دشوار بود، حرکت را بدون وزنه و با گرفتن تکیه‌گاه ثابت انجام بده.",
    video: V.bulgarianLunge, page: P.bulgarianLunge },
  { name: "نشر جانب دمبل", sets: "۲ ست × ۱۲ تکرار",
    note: "با دمبل‌های ۱.۵ کیلویی و بدون تاب دادن بدن. اگر سنگین بود، وزنه سبک‌تر بزن.",
    video: V.sideRaise, page: P.sideRaise },
  { name: "پشت بازو دمبل بالای سر", sets: "۲ ست × ۱۰ تکرار",
    note: "یک دمبل ۱.۵ کیلویی را با هر دو دست بالای سر نگه دار و آرام پایین بیاور.",
    video: V.tricepsOver, page: P.tricepsOver },
  { name: "ددباگ", sets: "۲ ست × ۱۰ تکرار هر سمت",
    note: "کمر در وضعیت طبیعی و کنترل‌شده روی زیرانداز بماند.",
    video: V.deadBug, page: P.deadBug },
  { name: "پلانک ضربه به شانه", sets: "۲ ست × ۸ تکرار هر سمت",
    note: "در صورت دشواری، حرکت را روی زانو انجام بده.",
    video: V.plankTap, page: P.plankTap },
];

// جلسه دوم | جمعه — پایین‌تنه، پشت و شکم
const sessionB = [
  { name: "هیپ تراست با دمبل", sets: "۳ ست × ۱۲ تکرار",
    note: "بالای حرکت ۱ تا ۲ ثانیه مکث کن. دمبل ۳ کیلویی را با محافظ روی لگن بگذار و شانه‌ها را روی سطح محکم ثابت نگه دار.",
    video: V.hipThrust, page: P.hipThrust },
  { name: "بالا آوردن پا از پهلو", sets: "۳ ست × ۱۲ تکرار هر پا",
    note: "بدن در یک راستا بماند و لگن به عقب نچرخد.",
    video: V.sideLegRaise, page: P.sideLegRaise },
  { name: "ددلیفت رومانیایی با دمبل", sets: "۲ ست × ۱۲ تکرار",
    note: "زانو کمی خم باشد؛ باسن به عقب برود و کمر صاف و کنترل‌شده بماند.",
    video: V.romanianDL, page: P.romanianDL },
  { name: "فایر هایدرنت", sets: "۲ ست × ۱۲ تکرار هر پا",
    note: "روی دست‌ها و زانوها قرار بگیر و پا را بدون چرخاندن کمر به طرفین باز کن.",
    video: V.fireHydrant, page: P.fireHydrant },
  { name: "زیربغل دمبل خم", sets: "۲ ست × ۱۲ تکرار",
    note: "با دو دمبل ۱.۵ یا ۳ کیلویی متناسب با توانایی‌ات؛ کمر صاف بماند.",
    video: V.bentRow, page: P.bentRow },
  { name: "کرانچ معکوس", sets: "۲ ست × ۱۲ تکرار",
    note: "حرکت آرام باشد و از تاب دادن پاها خودداری کن.",
    video: V.reverseCrunch, page: P.reverseCrunch },
];

const focusA = "ران، سرشانه، پشت بازو و شکم";
const focusB = "پایین‌تنه، پشت و شکم";

const weekNotes = {
  1: "هفته ۱ — روی یادگیری فرم صحیح حرکات تمرکز کن. اگر خسته شدی، یک ست از هر حرکت کافی است.",
  2: "هفته ۲ — همچنان اولویت با اجرای درست و منظم حرکات است.",
  3: "هفته ۳ — به‌تدریج به تعداد ست‌های برنامه برس؛ فقط اگر فرم صحیح ماند تکرارها را کامل کن.",
  4: "هفته ۴ — اگر همه ست‌ها آسان شدند، کمی تعداد تکرارها را افزایش بده.",
};

// ۸ روز تمرین ماه اول (۴ هفته × ۲ جلسه)
const days = [];
for (let w = 1; w <= 4; w++) {
  days.push({
    day: (w - 1) * 2 + 1, week: w, label: "یکشنبه",
    title: `جلسه اول — ران، سرشانه، پشت بازو و شکم`,
    focus: focusA, exercises: sessionA,
  });
  days.push({
    day: (w - 1) * 2 + 2, week: w, label: "جمعه",
    title: `جلسه دوم — پایین‌تنه، پشت و شکم`,
    focus: focusB, exercises: sessionB,
  });
}

// جملات انگیزشی
const quotes = [
  "هر روزی که تمرین می‌کنی، یک قدم به نسخه‌ی بهتر خودت نزدیک‌تر می‌شوی.",
  "استمرار مهم‌تر از تمرین سنگین است؛ فقط ادامه بده! 💪",
  "بدن تو بهترین سرمایه‌ات است؛ امروز درش سرمایه‌گذاری کن.",
  "انرژی‌ای که امروز می‌گذاری، فردا به شکل اعتمادبه‌نفس برمی‌گردد.",
  "عجله نکن؛ تغییر واقعی آرام اما مطمئن می‌آید. 🌱",
  "تو قوی‌تر از چیزی هستی که فکر می‌کنی.",
  "تمرین امروز، افتخار فردای توست.",
];

/* ===== عناصر صفحه ===== */
const homeScreen  = document.getElementById("homeScreen");
const monthScreen = document.getElementById("monthScreen");
const dayScreen   = document.getElementById("dayScreen");
const daysList    = document.getElementById("daysList");
const dayTitle    = document.getElementById("dayTitle");
const daySubtitle = document.getElementById("daySubtitle");
const exerciseList= document.getElementById("exerciseList");
const quoteText   = document.getElementById("quoteText");

/* ===== توابع کمکی ===== */
function showQuote() {
  quoteText.textContent = quotes[Math.floor(Math.random() * quotes.length)];
}
showQuote();
setInterval(showQuote, 12000);

function show(screen) {
  [homeScreen, monthScreen, dayScreen].forEach(s => s.classList.add("hidden"));
  screen.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ===== ساخت لیست روزها ===== */
function renderDays() {
  daysList.innerHTML = "";
  days.forEach(d => {
    const btn = document.createElement("button");
    btn.className = "day-card";
    btn.innerHTML = `
      <span class="day-num">روز<br>${d.day}</span>
      <span class="day-info">
        <h3>هفته ${d.week} — ${d.label}</h3>
        <p>${d.focus}</p>
      </span>
      <span class="arrow">‹</span>`;
    btn.addEventListener("click", () => openDay(d));
    daysList.appendChild(btn);
  });
}

/* ===== ساخت کارت تمرین (مشترک بین روز و گرم‌کردن) ===== */
function buildExerciseCard(ex, i) {
  const card = document.createElement("div");
  card.className = "exercise-card";

  const head = document.createElement("div");
  head.className = "exercise-head";
  head.innerHTML = `
    <span class="exercise-index">${i + 1}</span>
    <span class="ex-name">${ex.name}</span>
    <span class="ex-sets">${ex.sets}</span>`;
  card.appendChild(head);

  const note = document.createElement("p");
  note.className = "exercise-note";
  note.textContent = "💡 " + ex.note;
  card.appendChild(note);

  const wrap = document.createElement("div");
  wrap.className = "video-wrap";
  const video = document.createElement("video");
  video.src = ex.video;
  video.controls = true;
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  video.preload = "metadata";
  video.setAttribute("playsinline", "");
  wrap.appendChild(video);
  card.appendChild(wrap);

  const link = document.createElement("a");
  link.className = "video-link";
  link.href = ex.page;
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = "مشاهده توضیحات کامل در فیتامین ↗";
  card.appendChild(link);

  return card;
}

/* ===== ساخت لیست گرم‌کردن ===== */
function renderWarmup() {
  const box = document.getElementById("warmupList");
  box.innerHTML = "";
  warmup.forEach((ex, i) => box.appendChild(buildExerciseCard(ex, i)));
}
renderWarmup();

/* ===== ساخت صفحه روز ===== */
function openDay(d) {
  dayTitle.textContent = `روز ${d.day} — تمرین ${d.label}`;
  daySubtitle.textContent = `هفته ${d.week} | ${d.title}`;
  exerciseList.innerHTML = "";

  // کارت نکته هفته
  const focusCard = document.createElement("div");
  focusCard.className = "warmup-card";
  focusCard.innerHTML = `<h4>📌 تمرکز این هفته</h4><p class="note">${weekNotes[d.week]}</p>`;
  exerciseList.appendChild(focusCard);

  d.exercises.forEach((ex, i) => {
    exerciseList.appendChild(buildExerciseCard(ex, i));
  });

  show(dayScreen);
  showQuote();
}

/* ===== نصب روی گوشی (PWA) ===== */
// ثبت Service Worker
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}

// دکمه نصب
let deferredPrompt = null;
const installBtn = document.getElementById("installBtn");

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn.classList.remove("hidden");
});

installBtn.addEventListener("click", async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  const { outcome } = await deferredPrompt.userChoice;
  if (outcome === "accepted") installBtn.classList.add("hidden");
  deferredPrompt = null;
});

window.addEventListener("appinstalled", () => {
  installBtn.classList.add("hidden");
});

// اگر از روی آیکون باز شده باشه (حالت standalone)، دکمه را پنهان کن
if (window.matchMedia("(display-mode: standalone)").matches) {
  installBtn.classList.add("hidden");
}
document.getElementById("month1Btn").addEventListener("click", () => {
  renderDays();
  show(monthScreen);
  showQuote();
});
document.getElementById("backToHome").addEventListener("click", () => show(homeScreen));
document.getElementById("backToMonth").addEventListener("click", () => {
  renderDays();
  show(monthScreen);
});
