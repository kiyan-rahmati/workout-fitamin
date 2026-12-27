/* =========================================================
   برنامه تمرینی خانگی 💕 — نسخه ۳ ماهه
   تقویم ایرانی | پنل ماه‌ها | گرم‌کردن + شمارش ۱۰ به ۱
   ویدیو اتوپلای بی‌صدا | خروجی CSV/JSON/ICS
   ========================================================= */

/* ===== تبدیل تقویم ایرانی (Jalali) ===== */
const div = (a, b) => ~~(a / b);
const mod = (a, b) => a - ~~(a / b) * b;
const BREAKS = [-61, 9, 38, 199, 426, 686, 756, 818, 1111, 1181, 1210, 1635, 2060, 2097, 2192, 2262, 2324, 2394, 2456, 3178];

function jalCal(jy, withoutLeap) {
  const bl = BREAKS.length, gy = jy + 621;
  let leapJ = -14, jp = BREAKS[0], jm, jump, leap, leapG, march, n, i;
  for (i = 1; i < bl; i += 1) {
    jm = BREAKS[i]; jump = jm - jp;
    if (jy < jm) break;
    leapJ = leapJ + div(jump, 33) * 8 + div(mod(jump, 33), 4);
    jp = jm;
  }
  n = jy - jp;
  leapJ = leapJ + div(n, 33) * 8 + div(mod(n, 33) + 3, 4);
  if (mod(jump, 33) === 4 && jump - n === 4) leapJ += 1;
  leapG = div(gy, 4) - div((div(gy, 100) + 1) * 3, 4) - 150;
  march = 20 + leapJ - leapG;
  if (!withoutLeap) {
    if (jump - n < 6) n = n - jump + div(jump + 4, 33) * 33;
    leap = mod(mod(n + 1, 33) - 1, 4);
    if (leap === -1) leap = 4;
  }
  return { leap: leap, gy: gy, march: march };
}
function g2d(gy, gm, gd) {
  let d = div((gy + div(gm - 8, 6) + 100100) * 1461, 4)
    + div(153 * mod(gm + 9, 12) + 2, 5) + gd - 34840408;
  d = d - div(div(gy + 100100 + div(gm - 8, 6), 100) * 3, 4) + 752;
  return d;
}
function d2g(jdn) {
  let j = 4 * jdn + 139361631;
  j = j + div(div(4 * jdn + 183187720, 146097) * 3, 4) * 4 - 3908;
  const i = div(mod(j, 1461), 4) * 5 + 308;
  const gd = div(mod(i, 153), 5) + 1;
  const gm = mod(div(i, 153), 12) + 1;
  const gy = div(j, 1461) - 100100 + div(8 - gm, 6);
  return { gy, gm, gd };
}
function j2d(jy, jm, jd) {
  const r = jalCal(jy, true);
  return g2d(r.gy, 3, r.march) + (jm - 1) * 31 - div(jm, 7) * (jm - 7) + jd - 1;
}
function d2j(jdn) {
  const gy = d2g(jdn).gy;
  let jy = gy - 621;
  const r = jalCal(jy, false);
  const jdn1f = g2d(gy, 3, r.march);
  let k = jdn - jdn1f, jm, jd;
  if (k >= 0) {
    if (k <= 185) { jm = 1 + div(k, 31); jd = mod(k, 31) + 1; return { jy, jm, jd }; }
    k -= 186;
  } else {
    jy -= 1; k += 179;
    if (r.leap === 1) k += 1;
  }
  jm = 7 + div(k, 30); jd = mod(k, 30) + 1;
  return { jy, jm, jd };
}
const j2g = (jy, jm, jd) => d2g(j2d(jy, jm, jd));
const g2j = (gy, gm, gd) => d2j(g2d(gy, gm, gd));
const monthLen = (jy, jm) => jm <= 6 ? 31 : jm <= 11 ? 30 : (jalCal(jy, false).leap === 0 ? 29 : 30);

const MONTH_NAMES = ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور', 'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'];
const WEEK_NAMES = ['یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه', 'شنبه'];
const FA = n => String(n).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);

/* ===== تاریخ امروز ===== */
const NOW = new Date();
const TODAY = { gy: NOW.getFullYear(), gm: NOW.getMonth() + 1, gd: NOW.getDate() };
const TODAY_J = g2j(TODAY.gy, TODAY.gm, TODAY.gd);
const TODAY_KEY = `${TODAY.gy}-${String(TODAY.gm).padStart(2, '0')}-${String(TODAY.gd).padStart(2, '0')}`;

/* ===== ویدیوها (فیتامین — با جستجو پیدا شده‌اند) ===== */
const F = 'https://fitamin.ir/mag/wp-content/uploads/';
const P = 'https://fitamin.ir/mag/movement/';

// گرم کردن (۷ دقیقه)
const warmup = [
  { name: 'راه رفتن سریع درجا', time: '۱ دقیقه', note: 'گام‌های کوتاه و سریع؛ آرنج‌ها کمی خم باشند.', video: F + '2021/09/%D8%AC.mp4', page: P + '%D8%AC%D8%A7%DA%AF%DB%8C%D9%86%DA%AF/' },
  { name: 'چرخش دست‌ها و شانه‌ها', time: '۱ دقیقه', note: 'شانه‌ها را به عقب و جلو به آرامی چرخش بده.', video: F + '2022/12/2.mp4', page: P + '%DA%86%D8%B1%D8%AE%D8%B4-%D8%AF%D9%88%D8%B1%D8%A7%D9%86%DB%8C-%D8%B4%D8%A7%D9%86%D9%87/' },
  { name: 'چرخش کنترل‌شده لگن و مچ پا', time: '۱ دقیقه', note: 'هر طرف را چند بار آرام بچرخان؛ نباید درد داشته باشد.', video: F + '2023/02/15.mp4', page: P + '%DA%86%D8%B1%D8%AE%D8%B4-%D9%84%DA%AF%D9%86-%D8%A8%D9%87-%D8%A8%DB%8C%D8%B1%D9%88%D9%86-%D9%BE%D8%A7-%D8%AE%D9%85-%D9%85%D8%B9%DA%A9%D9%88%D8%B3/' },
  { name: 'اسکوات بدون وزنه', time: '۱۰ تکرار', note: 'زانوها هم‌جهت پنجه پا؛ باسن عقب برود و کمر صاف بماند.', video: F + '2021/11/%D8%A7%D8%B3%DA%A9%D9%88%D8%A7%D8%AA.mp4', page: P + '%D8%A7%D8%B3%DA%A9%D9%88%D8%A7%D8%AA/' },
  { name: 'باز و بسته کردن پاها', time: '۳۰ ثانیه', note: 'حرکت سبک و پرشی؛ روی پنجه پا بیا بالا.', video: F + '2023/01/12-1.mp4', page: P + '%D8%A8%D8%A7%D8%B2-%D9%88-%D8%A8%D8%B3%D8%AA%D9%87-%DA%A9%D8%B1%D8%AF%D9%86-%D9%BE%D8%A7%D9%87%D8%A7-%D9%88-%D8%AC%D8%A7%D9%85%D9%BE-%D8%B2%D8%A7%D9%86%D9%88-%D8%A8%D9%84%D9%86%D8%AF-%D8%AC%D9%81/' },
  { name: 'لانج سبک', time: '۶ تکرار هر پا', note: 'زانو را در راستای پنجه پا نگه دار؛ ابتدا بدون وزنه.', video: F + '2022/07/WhatsApp-Video-2022-07-15-at-6.12.48-PM.mp4', page: P + '%D9%84%D8%A7%D9%86%DA%AF-%D8%B1%D8%A7%D9%87-%D8%B1%D9%81%D8%AA%D9%86%DB%8C-%D8%AF%D9%85%D8%A8%D9%84/' },
  { name: 'راه رفتن درجا و حرکات سبک', time: 'باقی زمان', note: 'تا جایی که بدن گرم شود ادامه بده؛ خستگی ممنوع 💃', video: F + '2021/09/%D8%AC.mp4', page: P + '%D8%AC%D8%A7%DA%AF%DB%8C%D9%86%DA%AF/' },
];

/* ================= ماه اول ================= */
const sessionA1 = [
  { name: 'اسکوات جام', en: 'Goblet Squat', sets: '۳ ست × ۱۰ تکرار', note: 'دمبل را جلوی سینه نگه دار؛ زانوها هم‌جهت پنجه پا باشند.', video: F + '2022/08/1.mp4', page: P + '%DA%AF%D8%A7%D8%A8%D9%84%D8%AA-%D8%A7%D8%B3%DA%A9%D9%88%D8%A7%D8%AA/' },
  { name: 'لانج رو به جلو', en: 'Forward Lunge', sets: '۳ ست × ۱۰ تکرار هر پا', note: 'زانو در راستای پنجه پا؛ اول بدون وزنه تمرین کن.', video: F + '2022/07/WhatsApp-Video-2022-07-15-at-6.12.48-PM.mp4', page: P + '%D9%84%D8%A7%D9%86%DA%AF-%D8%B1%D8%A7%D9%87-%D8%B1%D9%81%D8%AA%D9%86%DB%8C-%D8%AF%D9%85%D8%A8%D9%84/' },
  { name: 'نشر جانب دمبل', en: 'Lateral Raise', sets: '۲ ست × ۱۲ تکرار', note: 'با دمبل ۱.۵ کیلویی و بدون تاب دادن بدن.', video: F + '2021/10/%D9%86%D8%B4%D8%B1-%D8%AC%D8%A7%D9%86%D8%A8-%D8%AF%D9%85%D8%A8%D9%84.mp4', page: P + '%D9%86%D8%B4%D8%B1-%D8%AC%D8%A7%D9%86%D8%A8-%D8%AF%D9%85%D8%A8%D9%84/' },
  { name: 'پشت بازو بالای سر با دمبل', en: 'Overhead Triceps Extension', sets: '۲ ست × ۱۰ تکرار', note: 'یک دمبل را با هر دو دست بالای سر نگه دار و آرام پایین بیاور.', video: F + '2022/11/15.mp4', page: P + '%D9%BE%D8%B4%D8%AA-%D8%A8%D8%A7%D8%B2%D9%88-%D8%AF%D9%85%D8%A8%D9%84-%D8%A7%DB%8C%D8%B3%D8%A7%D8%AF%D9%87/' },
  { name: 'ددباگ', en: 'Dead Bug', sets: '۲ ست × ۱۰ تکرار هر سمت', note: 'کمر در وضعیت طبیعی و کنترل‌شده روی زیرانداز بماند.', video: F + '2021/11/%D8%B3%DA%AF-%D9%BE%D8%B1%D9%86%D8%AF%D9%87.mp4', page: P + '%D8%B3%DA%AF-%D9%BE%D8%B1%D9%86%D8%AF%D9%87/' },
  { name: 'پلانک همراه با لمس شانه', en: 'Plank Shoulder Taps', sets: '۲ ست × ۸ تکرار هر سمت', note: 'لگن را ثابت نگه دار؛ در صورت دشواری روی زانو انجام بده.', video: F + '2021/10/%D9%BE%D9%84%D8%A7%D9%86%DA%A9-%D8%AC%DA%A9-%D9%88-%D9%84%D9%85%D8%B3-%D8%B3%D8%B1%D8%B4%D8%A7%D9%86%D9%87-%D8%B2%D8%A7%D9%86%D9%88-%D8%AE%D9%85.mp4', page: P + '%D9%BE%D9%84%D8%A7%D9%86%DA%A9-%D8%AC%DA%A9-%D9%88-%D9%84%D9%85%D8%B3-%D8%B3%D8%B1%D8%B4%D8%A7%D9%86%D9%87-%D8%B2%D8%A7%D9%86%D9%88-%D8%AE%D9%85/' },
  { name: 'پل باسن', en: 'Glute Bridge', sets: '۲ ست × ۱۵ تکرار', note: 'بالای حرکت ۱ تا ۲ ثانیه مکث کن و باسن را سفت کن.', video: F + '2021/09/%D9%BE%D9%84-%D8%A8%D8%A7%D8%B3%D9%86.mp4', page: P + '%D9%BE%D9%84/' },
  { name: 'ساق پا ایستاده', en: 'Standing Calf Raise', sets: '۲ ست × ۱۵ تکرار', note: 'آرام بالا و پایین برو؛ از صندلی محکم کمک بگیر.', video: F + '2023/03/8.mp4', page: P + '%D8%B3%D8%A7%D9%82-%D8%A7%DB%8C%D8%B3%D8%A7%D8%AF%D9%87-%D9%BE%D8%B4%D8%AA-%D9%85%DB%8C%D8%B2/' },
];
const sessionB1 = [
  { name: 'هیپ تراست با دمبل', en: 'Hip Thrust', sets: '۳ ست × ۱۲ تکرار', note: 'بالای حرکت ۱ تا ۲ ثانیه مکث کن؛ شانه‌ها روی سطح محکم.', video: F + '2022/11/3-1.mp4', page: P + '%D9%87%DB%8C%D9%BE-%D8%AA%D8%B1%D8%A7%D8%B3%D8%AA-%D8%AF%D9%85%D8%A8%D9%84/' },
  { name: 'بالا آوردن پا از پهلو', en: 'Side-Lying Leg Raise', sets: '۳ ست × ۱۲ تکرار هر پا', note: 'بدن در یک راستا بماند و لگن به عقب نچرخد.', video: F + '2023/01/2.mp4', page: P + '%D8%A8%D8%A7%D8%B2%DA%A9%D8%B1%D8%AF%D9%86-%D9%BE%D8%A7-%D8%AF%D8%B1%D8%AD%D8%A7%D9%84%D8%AA-%D8%AE%D9%88%D8%A7%D8%A8%DB%8C%D8%AF%D9%87-%D8%A8%D9%BE%D9%87%D9%84%D9%88/' },
  { name: 'ددلیفت رومانیایی با دمبل', en: 'Romanian Deadlift', sets: '۲ ست × ۱۲ تکرار', note: 'زانو کمی خم؛ باسن عقب برود و کمر صاف بماند.', video: F + '2021/11/%D8%AF%D8%AF%D9%84%DB%8C%D9%81%D8%AA-%D8%AF%D9%85%D8%A8%D9%84.mp4', page: P + '%D8%AF%D8%AF%D9%84%DB%8C%D9%81%D8%AA-%D8%AF%D9%85%D8%A8%D9%84/' },
  { name: 'فایر هایدرنت', en: 'Fire Hydrant', sets: '۲ ست × ۱۲ تکرار هر پا', note: 'روی دست و زانو؛ پا را بدون چرخاندن کمر باز کن.', video: F + '2023/01/5.mp4', page: P + '%DA%A9%DB%8C%DA%A9-%D8%A8%DA%A9-%D9%85%D8%AF%D9%86%DB%8C-%D9%BE%D8%A7-%D8%AE%D9%85/' },
  { name: 'زیربغل خم با دمبل', en: 'Bent-Over Dumbbell Row', sets: '۲ ست × ۱۲ تکرار', note: 'با دو دمبل ۱.۵ یا ۳ کیلویی؛ کمر صاف بماند.', video: F + '2021/10/%D8%B2%DB%8C%D8%B1%D8%A8%D8%BA%D9%84-%D8%AE%D9%85-%D8%AF%D9%85%D8%A8%D9%84-%D8%AA%DA%A9%D8%B1%D9%88%DB%8C-%D9%86%DB%8C%D9%85%DA%A9%D8%AA.mp4', page: P + '%D8%B2%DB%8C%D8%B1%D8%A8%D8%BA%D9%84-%D8%AE%D9%85-%D8%AF%D9%85%D8%A8%D9%84-%D8%AA%DA%A9-%D8%B1%D9%88%DB%8C-%D9%86%DB%8C%D9%85%DA%A9%D8%AA/' },
  { name: 'کرانچ معکوس', en: 'Reverse Crunch', sets: '۲ ست × ۱۲ تکرار', note: 'حرکت آرام باشد و از تاب دادن پاها خودداری کن.', video: F + '2021/09/%DA%A9%D8%B1%D8%A7%D9%86%DA%86-%D9%85%D8%B9%DA%A9%D9%88%D8%B3.mp4', page: P + '%DA%A9%D8%B1%D8%A7%D9%86%DA%86-%D9%85%D8%B9%DA%A9%D9%88%D8%B3/' },
  { name: 'اسکوات سومو', en: 'Sumo Squat', sets: '۲ ست × ۱۲ تکرار', note: 'پاها بازتر از عرض شانه؛ پنجه‌ها کمی بیرون.', video: F + '2021/09/%D8%B3%D9%88%D9%85%D9%88-%D8%A7%D8%B3%DA%A9%D9%88%D8%A7%D8%AA-%D8%AF%D9%85%D8%A8%D9%84.mp4', page: P + '%D8%B3%D9%88%D9%85%D9%88-%D8%A7%D8%B3%DA%A9%D9%88%D8%A7%D8%AA-%D8%AF%D9%85%D8%A8%D9%84/' },
  { name: 'لمس پاشنه برای شکم', en: 'Heel Touches', sets: '۲ ست × ۱۲ تکرار هر سمت', note: 'شانه‌ها را از زمین بلند نگه دار؛ گردن آزاد باشد.', video: F + '2021/09/%DA%A9%D8%B1%D8%A7%D9%86%DA%86-%D8%AA%D8%A7%DA%86.mp4', page: P + '%DA%A9%D8%B1%D8%A7%D9%86%DA%86-%D8%AA%D8%A7%DA%86/' },
];

/* ================= ماه دوم (هفته ۵ تا ۸) ================= */
const sessionA2 = [
  { name: 'اسکوات تا صندلی', en: 'Chair Squat', sets: '۳ ست × ۱۲ تکرار', note: 'تا روی صندلی پایین برو و بلند شو؛ کمر صاف و کنترل‌شده.', video: F + '2022/09/1-1.mp4', page: P + '%D8%A7%D8%B3%DA%A9%D9%88%D8%A7%D8%AA-%D8%AC%D8%B9%D8%A8%D9%87-%D9%87%D8%A7%D9%84%D8%AA%D8%B1/' },
  { name: 'پل باسن با مکث', en: 'Glute Bridge', sets: '۳ ست × ۱۵ تکرار', note: 'بالای حرکت ۱ تا ۲ ثانیه مکث کن و باسن را محکم سفت کن.', video: F + '2022/01/%D9%BE%D9%84-%D8%A8%D8%A7%D8%B3%D9%86-%D8%AF%D9%85%D8%A8%D9%84.mp4', page: P + '%D9%BE%D9%84-%D8%A8%D8%A7%D8%B3%D9%86-%D8%AF%D9%85%D8%A8%D9%84/' },
  { name: 'ددلیفت رومانیایی با دمبل', en: 'Romanian Deadlift', sets: '۲ ست × ۱۲ تکرار', note: 'زانو کمی خم؛ باسن عقب برود و کمر صاف بماند.', video: F + '2021/11/%D8%AF%D8%AF%D9%84%DB%8C%D9%81%D8%AA-%D8%AF%D9%85%D8%A8%D9%84.mp4', page: P + '%D8%AF%D8%AF%D9%84%DB%8C%D9%81%D8%AA-%D8%AF%D9%85%D8%A8%D9%84/' },
  { name: 'بالا بردن پا از پهلو ایستاده', en: 'Standing Side Leg Raise', sets: '۲ ست × ۱۵ تکرار هر پا', note: 'پا را به پهلو بلند کن؛ بدون تکان دادن تنه.', video: F + '2023/01/6-2.mp4', page: P + '%D8%AE%D8%A7%D8%B1%D8%AC-%D8%B1%D8%A7%D9%86-%D8%A7%DB%8C%D8%B3%D8%AA%D8%A7%D8%AF%D9%87-%D9%BE%D8%A7-%D8%AE%D9%85-%D8%A8%D8%A7-%DA%A9%D8%B4/' },
  { name: 'نشر جانب دمبل', en: 'Lateral Raise', sets: '۲ ست × ۱۲ تکرار', note: 'با دمبل ۱.۵ کیلویی و بدون تاب دادن بدن.', video: F + '2021/10/%D9%86%D8%B4%D8%B1-%D8%AC%D8%A7%D9%86%D8%A8-%D8%AF%D9%85%D8%A8%D9%84.mp4', page: P + '%D9%86%D8%B4%D8%B1-%D8%AC%D8%A7%D9%86%D8%A8-%D8%AF%D9%85%D8%A8%D9%84/' },
  { name: 'پشت بازو بالای سر با دمبل', en: 'Overhead Triceps Extension', sets: '۲ ست × ۱۲ تکرار', note: 'یک دمبل را با هر دو دست بالای سر نگه دار و آرام پایین بیاور.', video: F + '2022/11/15.mp4', page: P + '%D9%BE%D8%B4%D8%AA-%D8%A8%D8%A7%D8%B2%D9%88-%D8%AF%D9%85%D8%A8%D9%84-%D8%A7%DB%8C%D8%B3%D8%A7%D8%AF%D9%87/' },
  { name: 'ددباگ', en: 'Dead Bug', sets: '۲ ست × ۱۰ تکرار هر سمت', note: 'کمر در وضعیت طبیعی و کنترل‌شده روی زیرانداز بماند.', video: F + '2021/11/%D8%B3%DA%AF-%D9%BE%D8%B1%D9%86%D8%AF%D9%87.mp4', page: P + '%D8%B3%DA%AF-%D9%BE%D8%B1%D9%86%D8%AF%D9%87/' },
  { name: 'ساق پا ایستاده', en: 'Standing Calf Raise', sets: '۲ ست × ۱۵ تکرار', note: 'آرام بالا و پایین برو؛ از صندلی محکم کمک بگیر.', video: F + '2023/03/8.mp4', page: P + '%D8%B3%D8%A7%D9%82-%D8%A7%DB%8C%D8%B3%D8%A7%D8%AF%D9%87-%D9%BE%D8%B4%D8%AA-%D9%85%DB%8C%D8%B2/' },
];
const sessionB2 = [
  { name: 'هیپ تراست با دمبل', en: 'Hip Thrust', sets: '۳ ست × ۱۲ تکرار', note: 'بالای حرکت ۱ تا ۲ ثانیه مکث کن؛ شانه‌ها روی سطح محکم.', video: F + '2022/11/3-1.mp4', page: P + '%D9%87%DB%8C%D9%BE-%D8%AA%D8%B1%D8%A7%D8%B3%D8%AA-%D8%AF%D9%85%D8%A8%D9%84/' },
  { name: 'بالا آوردن پا از پهلو خوابیده', en: 'Side-Lying Leg Raise', sets: '۳ ست × ۱۵ تکرار هر پا', note: 'بدن در یک راستا بماند و لگن به عقب نچرخد.', video: F + '2023/01/2.mp4', page: P + '%D8%A8%D8%A7%D8%B2%DA%A9%D8%B1%D8%AF%D9%86-%D9%BE%D8%A7-%D8%AF%D8%B1%D8%AD%D8%A7%D9%84%D8%AA-%D8%AE%D9%88%D8%A7%D8%A8%DB%8C%D8%AF%D9%87-%D8%A8%D9%BE%D9%87%D9%84%D9%88/' },
  { name: 'اسکوات سومو تا صندلی', en: 'Sumo Chair Squat', sets: '۲ ست × ۱۲ تکرار', note: 'پاها بازتر از عرض شانه؛ تا روی صندلی پایین بیا.', video: F + '2022/09/11.mp4', page: P + '%D8%B3%D9%88%D9%85%D9%88-%D8%A7%D8%B3%DA%A9%D9%88%D8%A7%D8%AA-%D8%AF%D9%85%D8%A8%D9%84-%D8%B1%D9%88%DB%8C-%D8%A7%D8%B3%D8%AA%D9%BE/' },
  { name: 'زیربغل خم با دمبل', en: 'Bent-Over Dumbbell Row', sets: '۳ ست × ۱۲ تکرار', note: 'با دو دمبل ۱.۵ یا ۳ کیلویی؛ کمر صاف بماند.', video: F + '2021/10/%D8%B2%DB%8C%D8%B1%D8%A8%D8%BA%D9%84-%D8%AE%D9%85-%D8%AF%D9%85%D8%A8%D9%84-%D8%AA%DA%A9%D8%B1%D9%88%DB%8C-%D9%86%DB%8C%D9%85%DA%A9%D8%AA.mp4', page: P + '%D8%B2%DB%8C%D8%B1%D8%A8%D8%BA%D9%84-%D8%AE%D9%85-%D8%AF%D9%85%D8%A8%D9%84-%D8%AA%DA%A9-%D8%B1%D9%88%DB%8C-%D9%86%DB%8C%D9%85%DA%A9%D8%AA/' },
  { name: 'فایر هایدرنت', en: 'Fire Hydrant', sets: '۲ ست × ۱۲ تکرار هر پا', note: 'روی دست و زانو؛ پا را بدون چرخاندن کمر باز کن.', video: F + '2023/01/5.mp4', page: P + '%DA%A9%DB%8C%DA%A9-%D8%A8%DA%A9-%D9%85%D8%AF%D9%86%DB%8C-%D9%BE%D8%A7-%D8%AE%D9%85/' },
  { name: 'کرانچ معکوس', en: 'Reverse Crunch', sets: '۲ ست × ۱۲ تکرار', note: 'حرکت آرام باشد و از تاب دادن پاها خودداری کن.', video: F + '2021/09/%DA%A9%D8%B1%D8%A7%D9%86%DA%86-%D9%85%D8%B9%DA%A9%D9%88%D8%B3.mp4', page: P + '%DA%A9%D8%B1%D8%A7%D9%86%DA%86-%D9%85%D8%B9%DA%A9%D9%88%D8%B3/' },
  { name: 'لمس پاشنه برای شکم', en: 'Heel Touches', sets: '۲ ست × ۱۲ تکرار هر سمت', note: 'شانه‌ها را از زمین بلند نگه دار؛ گردن آزاد باشد.', video: F + '2021/09/%DA%A9%D8%B1%D8%A7%D9%86%DA%86-%D8%AA%D8%A7%DA%86.mp4', page: P + '%DA%A9%D8%B1%D8%A7%D9%86%DA%86-%D8%AA%D8%A7%DA%86/' },
  { name: 'بالا آوردن مستقیم پا خوابیده', en: 'Straight Leg Raise', sets: '۲ ست × ۱۰ تکرار هر پا', note: 'پا را صاف بالا بیاور و آرام پایین بیاور؛ کمر به زمین چسبیده باشد.', video: F + '2021/09/%DA%A9%D8%B1%D8%A7%D9%86%DA%86-%D9%BE%D8%A7-%D8%B5%D8%A7%D9%81-%D8%B6%D8%B1%D8%A8%D8%AF%D8%B1%DB%8C.mp4', page: P + '%DA%A9%D8%B1%D8%A7%D9%86%DA%86-%D9%BE%D8%A7-%D8%B5%D8%A7%D9%81-%D8%B6%D8%B1%D8%A8%D8%AF%D8%B1%DB%8C/' },
];

/* ================= ماه سوم (هفته ۹ تا ۱۲) ================= */
const sessionA3 = [
  { name: 'اسکوات تا صندلی با دمبل', en: 'Chair Goblet Squat', sets: '۳ ست × ۱۲ تکرار', note: 'دمبل جلوی سینه؛ تا روی صندلی پایین بیا و با کنترل بلند شو.', video: F + '2022/08/1.mp4', page: P + '%DA%AF%D8%A7%D8%A8%D9%84%D8%AA-%D8%A7%D8%B3%DA%A9%D9%88%D8%A7%D8%AA/' },
  { name: 'هیپ تراست با مکث ۲ ثانیه‌ای', en: 'Hip Thrust', sets: '۳ ست × ۱۵ تکرار', note: 'بالای حرکت ۲ ثانیه کامل مکث کن و باسن را محکم سفت کن.', video: F + '2022/11/3-1.mp4', page: P + '%D9%87%DB%8C%D9%BE-%D8%AA%D8%B1%D8%A7%D8%B3%D8%AA-%D8%AF%D9%85%D8%A8%D9%84/' },
  { name: 'ددلیفت رومانیایی با دمبل', en: 'Romanian Deadlift', sets: '۳ ست × ۱۲ تکرار', note: 'زانو کمی خم؛ باسن عقب برود و کمر صاف بماند.', video: F + '2021/11/%D8%AF%D8%AF%D9%84%DB%8C%D9%81%D8%AA-%D8%AF%D9%85%D8%A8%D9%84.mp4', page: P + '%D8%AF%D8%AF%D9%84%DB%8C%D9%81%D8%AA-%D8%AF%D9%85%D8%A8%D9%84/' },
  { name: 'بالا بردن پا از پهلو ایستاده', en: 'Standing Side Leg Raise', sets: '۳ ست × ۱۵ تکرار هر پا', note: 'پا را به پهلو بلند کن؛ بدون تکان دادن تنه.', video: F + '2023/01/6-2.mp4', page: P + '%D8%AE%D8%A7%D8%B1%D8%AC-%D8%B1%D8%A7%D9%86-%D8%A7%DB%8C%D8%B3%D8%AA%D8%A7%D8%AF%D9%87-%D9%BE%D8%A7-%D8%AE%D9%85-%D8%A8%D8%A7-%DA%A9%D8%B4/' },
  { name: 'نشر جانب دمبل', en: 'Lateral Raise', sets: '۳ ست × ۱۲ تکرار', note: 'با دمبل ۱.۵ یا ۳ کیلویی و بدون تاب دادن بدن.', video: F + '2021/10/%D9%86%D8%B4%D8%B1-%D8%AC%D8%A7%D9%86%D8%A8-%D8%AF%D9%85%D8%A8%D9%84.mp4', page: P + '%D9%86%D8%B4%D8%B1-%D8%AC%D8%A7%D9%86%D8%A8-%D8%AF%D9%85%D8%A8%D9%84/' },
  { name: 'پشت بازو بالای سر با دمبل', en: 'Overhead Triceps Extension', sets: '۳ ست × ۱۰ تکرار', note: 'یک دمبل را با هر دو دست بالای سر نگه دار و آرام پایین بیاور.', video: F + '2022/11/15.mp4', page: P + '%D9%BE%D8%B4%D8%AA-%D8%A8%D8%A7%D8%B2%D9%88-%D8%AF%D9%85%D8%A8%D9%84-%D8%A7%DB%8C%D8%B3%D8%A7%D8%AF%D9%87/' },
  { name: 'پلانک روی زانو', en: 'Knee Plank', sets: '۲ ست × ۲۰ تا ۳۰ ثانیه', note: 'بدن در یک خط؛ در صورت نیاز زانوها روی زیرانداز باشند.', video: F + '2022/10/1-2.mp4', page: P + '%D8%AE%D9%85-%DA%A9%D8%B1%D8%AF%D9%86-%D8%B2%D8%A7%D9%86%D9%88-%D9%BE%D9%84%D8%A7%D9%86%DA%A9/' },
  { name: 'ددباگ', en: 'Dead Bug', sets: '۲ ست × ۱۲ تکرار هر سمت', note: 'کمر در وضعیت طبیعی و کنترل‌شده روی زیرانداز بماند.', video: F + '2021/11/%D8%B3%DA%AF-%D9%BE%D8%B1%D9%86%D8%AF%D9%87.mp4', page: P + '%D8%B3%DA%AF-%D9%BE%D8%B1%D9%86%D8%AF%D9%87/' },
];
const sessionB3 = [
  { name: 'هیپ تراست با دمبل', en: 'Hip Thrust', sets: '۳ ست × ۱۵ تکرار', note: 'بالای حرکت ۱ تا ۲ ثانیه مکث کن؛ شانه‌ها روی سطح محکم.', video: F + '2022/11/3-1.mp4', page: P + '%D9%87%DB%8C%D9%BE-%D8%AA%D8%B1%D8%A7%D8%B3%D8%AA-%D8%AF%D9%85%D8%A8%D9%84/' },
  { name: 'اسکوات سومو تا صندلی', en: 'Sumo Chair Squat', sets: '۳ ست × ۱۲ تکرار', note: 'پاها بازتر از عرض شانه؛ تا روی صندلی پایین بیا.', video: F + '2022/09/11.mp4', page: P + '%D8%B3%D9%88%D9%85%D9%88-%D8%A7%D8%B3%DA%A9%D9%88%D8%A7%D8%AA-%D8%AF%D9%85%D8%A8%D9%84-%D8%B1%D9%88%DB%8C-%D8%A7%D8%B3%D8%AA%D9%BE/' },
  { name: 'بالا آوردن پا از پهلو خوابیده', en: 'Side-Lying Leg Raise', sets: '۳ ست × ۱۵ تکرار هر پا', note: 'بدن در یک راستا بماند و لگن به عقب نچرخد.', video: F + '2023/01/2.mp4', page: P + '%D8%A8%D8%A7%D8%B2%DA%A9%D8%B1%D8%AF%D9%86-%D9%BE%D8%A7-%D8%AF%D8%B1%D8%AD%D8%A7%D9%84%D8%AA-%D8%AE%D9%88%D8%A7%D8%A8%DB%8C%D8%AF%D9%87-%D8%A8%D9%BE%D9%87%D9%84%D9%88/' },
  { name: 'زیربغل خم با دمبل', en: 'Bent-Over Dumbbell Row', sets: '۳ ست × ۱۲ تکرار', note: 'با دو دمبل ۱.۵ یا ۳ کیلویی؛ کمر صاف بماند.', video: F + '2021/10/%D8%B2%DB%8C%D8%B1%D8%A8%D8%BA%D9%84-%D8%AE%D9%85-%D8%AF%D9%85%D8%A8%D9%84-%D8%AA%DA%A9%D8%B1%D9%88%DB%8C-%D9%86%DB%8C%D9%85%DA%A9%D8%AA.mp4', page: P + '%D8%B2%DB%8C%D8%B1%D8%A8%D8%BA%D9%84-%D8%AE%D9%85-%D8%AF%D9%85%D8%A8%D9%84-%D8%AA%DA%A9-%D8%B1%D9%88%DB%8C-%D9%86%DB%8C%D9%85%DA%A9%D8%AA/' },
  { name: 'فایر هایدرنت', en: 'Fire Hydrant', sets: '۲ ست × ۱۵ تکرار هر پا', note: 'روی دست و زانو؛ پا را بدون چرخاندن کمر باز کن.', video: F + '2023/01/5.mp4', page: P + '%DA%A9%DB%8C%DA%A9-%D8%A8%DA%A9-%D9%85%D8%AF%D9%86%DB%8C-%D9%BE%D8%A7-%D8%AE%D9%85/' },
  { name: 'ساق پا ایستاده', en: 'Standing Calf Raise', sets: '۳ ست × ۱۸ تکرار', note: 'آرام بالا و پایین برو؛ از صندلی محکم کمک بگیر.', video: F + '2023/03/8.mp4', page: P + '%D8%B3%D8%A7%D9%82-%D8%A7%DB%8C%D8%B3%D8%A7%D8%AF%D9%87-%D9%BE%D8%B4%D8%AA-%D9%85%DB%8C%D8%B2/' },
  { name: 'کرانچ معکوس', en: 'Reverse Crunch', sets: '۳ ست × ۱۲ تکرار', note: 'حرکت آرام باشد و از تاب دادن پاها خودداری کن.', video: F + '2021/09/%DA%A9%D8%B1%D8%A7%D9%86%DA%86-%D9%85%D8%B9%DA%A9%D9%88%D8%B3.mp4', page: P + '%DA%A9%D8%B1%D8%A7%D9%86%DA%86-%D9%85%D8%B9%DA%A9%D9%88%D8%B3/' },
  { name: 'لمس پاشنه برای شکم', en: 'Heel Touches', sets: '۲ ست × ۱۵ تکرار هر سمت', note: 'شانه‌ها را از زمین بلند نگه دار؛ گردن آزاد باشد.', video: F + '2021/09/%DA%A9%D8%B1%D8%A7%D9%86%DA%86-%D8%AA%D8%A7%DA%86.mp4', page: P + '%DA%A9%D8%B1%D8%A7%D9%86%DA%86-%D8%AA%D8%A7%DA%86/' },
];

/* ===== بخش‌های هوازی ===== */
const cardioItem = (name, time, video, page) => ({ name, time, video, page });
const CARDIO_2A = {
  items: [
    cardioItem('راه رفتن سریع درجا', '۱ دقیقه', F + '2021/09/%D8%AC.mp4', P + '%D8%AC%D8%A7%DA%AF%DB%8C%D9%86%DA%AF/'),
    cardioItem('قدم به طرفین', '۱ دقیقه', F + '2021/09/%D8%A7%D8%B3%DA%A9%D9%88%D8%A7%D8%AA-%D8%B1%D8%A7%D9%87-%D8%B1%D9%81%D8%AA%D9%86%DB%8C-%D8%A7%D8%B2-%D9%BE%D9%87%D9%84%D9%88-2.mp4', P + '%D8%A7%D8%B3%DA%A9%D9%88%D8%A7%D8%AA-%D8%B1%D8%A7%D9%87-%D8%B1%D9%81%D8%AA%D9%86%DB%8C-%D8%A7%D8%B2-%D9%BE%D9%87%D9%84%D9%88/'),
    cardioItem('بالا آوردن آرام زانوها', '۱ دقیقه', F + '2021/09/%D8%B2%D8%A7%D9%86%D9%88-%D8%A8%D9%84%D9%86%D8%AF-%D8%A8%D8%A7-%D9%85%DA%A9%D8%AB.mp4', P + '%D8%B2%D8%A7%D9%86%D9%88-%D8%A8%D9%84%D9%86%D8%AF-%D8%A8%D8%A7-%D9%85%DA%A9%D8%AB/'),
    cardioItem('حرکت دست و پا به شکل ریتمیک', '۱ دقیقه', F + '2023/01/12-1.mp4', P + '%D8%A8%D8%A7%D8%B2-%D9%88-%D8%A8%D8%B3%D8%AA%D9%87-%DA%A9%D8%B1%D8%AF%D9%86-%D9%BE%D8%A7%D9%87%D8%A7-%D9%88-%D8%AC%D8%A7%D9%85%D9%BE-%D8%B2%D8%A7%D9%86%D9%88-%D8%A8%D9%84%D9%86%D8%AF-%D8%AC%D9%81/'),
  ],
  cycle: 'این چرخه را ۲ بار تکرار کن.',
};
const CARDIO_2B = {
  items: [
    cardioItem('قدم به طرفین', '۱ دقیقه', F + '2021/09/%D8%A7%D8%B3%DA%A9%D9%88%D8%A7%D8%AA-%D8%B1%D8%A7%D9%87-%D8%B1%D9%81%D8%AA%D9%86%DB%8C-%D8%A7%D8%B2-%D9%BE%D9%87%D9%84%D9%88-2.mp4', P + '%D8%A7%D8%B3%DA%A9%D9%88%D8%A7%D8%AA-%D8%B1%D8%A7%D9%87-%D8%B1%D9%81%D8%AA%D9%86%DB%8C-%D8%A7%D8%B2-%D9%BE%D9%87%D9%84%D9%88/'),
    cardioItem('راه رفتن درجا', '۱ دقیقه', F + '2021/09/%D8%AC.mp4', P + '%D8%AC%D8%A7%DA%AF%DB%8C%D9%86%DA%AF/'),
    cardioItem('قدم جلو و عقب کوتاه', '۱ دقیقه', F + '2021/10/%D8%B2%D8%A7%D9%86%D9%88%D8%A8%D9%84%D9%86%D8%AF-%D8%AC%D9%81%D8%AA.mp4', P + '%D8%B2%D8%A7%D9%86%D9%88-%D8%A8%D9%84%D9%86%D8%AF-%D8%AC%D9%81%D8%AA/'),
    cardioItem('حرکت آرام دست‌ها همراه قدم زدن', '۱ دقیقه', F + '2021/09/%D8%AC.mp4', P + '%D8%AC%D8%A7%DA%AF%DB%8C%D9%86%DA%AF/'),
  ],
  cycle: 'این چرخه را ۲ بار تکرار کن.',
};
const CARDIO_3A = {
  items: [
    cardioItem('قدم به طرفین همراه با حرکت دست‌ها', '۱ دقیقه', F + '2021/09/%D8%A7%D8%B3%DA%A9%D9%88%D8%A7%D8%AA-%D8%B1%D8%A7%D9%87-%D8%B1%D9%81%D8%AA%D9%86%DB%8C-%D8%A7%D8%B2-%D9%BE%D9%87%D9%84%D9%88-2.mp4', P + '%D8%A7%D8%B3%DA%A9%D9%88%D8%A7%D8%AA-%D8%B1%D8%A7%D9%87-%D8%B1%D9%81%D8%AA%D9%86%DB%8C-%D8%A7%D8%B2-%D9%BE%D9%87%D9%84%D9%88/'),
    cardioItem('راه رفتن سریع درجا', '۱ دقیقه', F + '2021/09/%D8%AC.mp4', P + '%D8%AC%D8%A7%DA%AF%DB%8C%D9%86%DA%AF/'),
    cardioItem('قدم جلو و عقب کوتاه', '۱ دقیقه', F + '2021/10/%D8%B2%D8%A7%D9%86%D9%88%D8%A8%D9%84%D9%86%D8%AF-%D8%AC%D9%81%D8%AA.mp4', P + '%D8%B2%D8%A7%D9%86%D9%88-%D8%A8%D9%84%D9%86%D8%AF-%D8%AC%D9%81%D8%AA/'),
    cardioItem('قدم به طرفین با مکث', '۱ دقیقه', F + '2021/09/%D8%A7%D8%B3%DA%A9%D9%88%D8%A7%D8%AA-%D8%B1%D8%A7%D9%87-%D8%B1%D9%81%D8%AA%D9%86%DB%8C-%D8%A7%D8%B2-%D9%BE%D9%87%D9%84%D9%88-2.mp4', P + '%D8%A7%D8%B3%DA%A9%D9%88%D8%A7%D8%AA-%D8%B1%D8%A7%D9%87-%D8%B1%D9%81%D8%AA%D9%86%DB%8C-%D8%A7%D8%B2-%D9%BE%D9%87%D9%84%D9%88/'),
  ],
  cycle: 'این چرخه را ۲ تا ۳ بار، متناسب با توان بدنت انجام بده.',
};
const CARDIO_3B = {
  items: [
    cardioItem('راه رفتن سریع درجا', '۱ دقیقه', F + '2021/09/%D8%AC.mp4', P + '%D8%AC%D8%A7%DA%AF%DB%8C%D9%86%DA%AF/'),
    cardioItem('قدم به طرفین', '۱ دقیقه', F + '2021/09/%D8%A7%D8%B3%DA%A9%D9%88%D8%A7%D8%AA-%D8%B1%D8%A7%D9%87-%D8%B1%D9%81%D8%AA%D9%86%DB%8C-%D8%A7%D8%B2-%D9%BE%D9%87%D9%84%D9%88-2.mp4', P + '%D8%A7%D8%B3%DA%A9%D9%88%D8%A7%D8%AA-%D8%B1%D8%A7%D9%87-%D8%B1%D9%81%D8%AA%D9%86%DB%8C-%D8%A7%D8%B2-%D9%BE%D9%87%D9%84%D9%88/'),
    cardioItem('حرکت ریتمیک دست و پا', '۱ دقیقه', F + '2023/01/12-1.mp4', P + '%D8%A8%D8%A7%D8%B2-%D9%88-%D8%A8%D8%B3%D8%AA%D9%87-%DA%A9%D8%B1%D8%AF%D9%86-%D9%BE%D8%A7%D9%87%D8%A7-%D9%88-%D8%AC%D8%A7%D9%85%D9%BE-%D8%B2%D8%A7%D9%86%D9%88-%D8%A8%D9%84%D9%86%D8%AF-%D8%AC%D9%81/'),
    cardioItem('قدم‌های کوتاه جلو و عقب', '۱ دقیقه', F + '2021/10/%D8%B2%D8%A7%D9%86%D9%88%D8%A8%D9%84%D9%86%D8%AF-%D8%AC%D9%81%D8%AA.mp4', P + '%D8%B2%D8%A7%D9%86%D9%88-%D8%A8%D9%84%D9%86%D8%AF-%D8%AC%D9%81%D8%AA/'),
  ],
  cycle: 'این چرخه را ۲ تا ۳ بار انجام بده.',
};

/* ===== تمرین‌های کمکی تقویت زانو (ماه ۲ و ۳) ===== */
const KNEE_HELP = [
  { name: 'سفت کردن عضله جلوی ران', en: 'Quad Sets', sets: '۲ ست × ۱۰ تکرار', note: 'هر بار ۵ ثانیه نگه دار؛ با دامنه راحت و بدون درد.', video: F + '2021/09/%D8%A8%D8%A7-%D8%AF%DB%8C%D9%88%D8%A7%D8%B1.mp4', page: P + '%D8%A7%D8%B3%DA%A9%D8%A7%D8%AA-%D8%A7%DB%8C%D8%B3%D8%AA%D8%A7-%D8%AA%DA%A9%DB%8C%D9%87-%D8%A8%D9%87-%D8%AF%DB%8C%D9%88%D8%A7%D8%B1/' },
  { name: 'بالا آوردن مستقیم پا خوابیده', en: 'Straight Leg Raise', sets: '۲ ست × ۱۰ تکرار هر پا', note: 'پا را صاف بالا بیاور و آرام پایین بیاور.', video: F + '2021/09/%DA%A9%D8%B1%D8%A7%D9%86%DA%86-%D9%BE%D8%A7-%D8%B5%D8%A7%D9%81-%D8%B6%D8%B1%D8%A8%D8%AF%D8%B1%DB%8C.mp4', page: P + '%DA%A9%D8%B1%D8%A7%D9%86%DA%86-%D9%BE%D8%A7-%D8%B5%D8%A7%D9%81-%D8%B6%D8%B1%D8%A8%D8%AF%D8%B1%DB%8C/' },
  { name: 'نشستن و بلند شدن آرام از صندلی', en: 'Sit to Stand', sets: '۲ ست × ۸ تکرار', note: 'از صندلی بلند؛ بدون تکان و با کنترل کامل.', video: F + '2022/09/1-1.mp4', page: P + '%D8%A7%D8%B3%DA%A9%D9%88%D8%A7%D8%AA-%D8%AC%D8%B9%D8%A8%D9%87-%D9%87%D8%A7%D9%84%D8%AA%D8%B1/' },
];

/* ===== ساختار برنامه ۳ ماهه ===== */
const PROGRAMS = [
  {
    name: 'ماه اول', sub: 'هفته ۱ تا ۴ — یادگیری فرم صحیح',
    A: sessionA1, B: sessionB1, cardioA: null, cardioB: null, knee: false,
    focusA: 'ران، پایین‌تنه، سرشانه، پشت بازو و شکم',
    focusB: 'پایین‌تنه، باسن، پشت و شکم',
    rest: '۶۰ تا ۹۰ ثانیه',
  },
  {
    name: 'ماه دوم', sub: 'هفته ۵ تا ۸ — استقامت و فرم‌دهی',
    A: sessionA2, B: sessionB2, cardioA: CARDIO_2A, cardioB: CARDIO_2B, knee: true,
    focusA: 'ران، باسن، شانه، پشت بازو و شکم',
    focusB: 'باسن، پشت پا، پشت بدن و شکم',
    rest: '۶۰ تا ۹۰ ثانیه',
  },
  {
    name: 'ماه سوم', sub: 'هفته ۹ تا ۱۲ — قدرت و پویایی',
    A: sessionA3, B: sessionB3, cardioA: CARDIO_3A, cardioB: CARDIO_3B, knee: true,
    focusA: 'پایین‌تنه، باسن، شانه، پشت بازو و شکم',
    focusB: 'باسن، پا، پشت، شکم و استقامت',
    rest: '۴۵ تا ۷۵ ثانیه (کمی کوتاه‌تر)',
  },
];

const QUOTES = [
  'امروز هم مثل دیروز، عالی بودی! 💕',
  'هر جلسه‌ای که میزنی، یه قدم به قوی‌ترین نسخه خودت نزدیک‌تر میشی 🌸',
  'بدن تو شگفت‌انگیزه؛ فقط باهاش مهربون باش و ادامه بده ✨',
  'تو فقط باید امروز رو انجام بدی، بقیه‌اش با من 💪',
  'استمرار مهم‌تر از تمرین سنگینه — و تو داری ادامه میدی! 🔥',
  'به خودت افتخار کن، چون هر روز داری بهتر میشی 💖',
];

/* ===== ذخیره‌سازی (کش مرورگر — ماندگار بین ورودها) ===== */
const KEY = 'fit_love_v3';
const store = (() => {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || localStorage.getItem('fit_love_v2'));
    if (s && s.start) return s;
  } catch (e) {}
  return { start: { y: TODAY_J.jy, m: TODAY_J.jm }, done: {}, warmed: {} };
})();
const save = () => localStorage.setItem(KEY, JSON.stringify(store));

/* ===== محاسبه جلسات ===== */
function addMonths(y, m, delta) {
  let t = m - 1 + delta;
  y += div(t, 12); m = mod(t, 12) + 1;
  return { y, m };
}

function monthInfo(i) {
  const { y, m } = addMonths(store.start.y, store.start.m, i);
  const len = monthLen(y, m);
  const sessions = [];
  for (let d = 1; d <= len; d++) {
    const g = j2g(y, m, d);
    const wd = new Date(g.gy, g.gm - 1, g.gd).getDay(); // 0=یکشنبه, 5=جمعه
    if (wd === 0 || wd === 5) {
      const key = `${g.gy}-${String(g.gm).padStart(2, '0')}-${String(g.gd).padStart(2, '0')}`;
      sessions.push({ day: d, jy: y, jm: m, g, key, mi: i, type: wd === 0 ? 'A' : 'B', weekday: WEEK_NAMES[wd] });
    }
  }
  const isCurrent = (TODAY_J.jy === y && TODAY_J.jm === m);
  const isPast = (TODAY_J.jy > y) || (TODAY_J.jy === y && TODAY_J.jm > m);
  let visible = sessions;
  if (isCurrent) {
    const rest = sessions.filter(s => s.key >= TODAY_KEY);
    visible = rest.length ? rest : sessions;
  }
  const doneCount = sessions.filter(s => store.done[s.key]).length;
  const allDone = sessions.length > 0 && doneCount === sessions.length;
  const closed = allDone || isPast;
  return { i, y, m, len, sessions: visible, allSessions: sessions, doneCount, allDone, closed, isCurrent, isPast, total: sessions.length };
}

function activeMonthIndex() {
  for (let i = 0; i < 3; i++) if (!monthInfo(i).closed) return i;
  return 2;
}

function nextUndoneSession() {
  for (let i = 0; i < 3; i++) {
    const info = monthInfo(i);
    if (info.closed) continue;
    const s = info.sessions.find(x => !store.done[x.key] && x.key <= TODAY_KEY);
    if (s) return s;
  }
  return null;
}

function streakCount() {
  const all = [];
  for (let i = 0; i < 3; i++) all.push(...monthInfo(i).allSessions);
  const sorted = all.filter(s => s.key <= TODAY_KEY).sort((a, b) => a.key.localeCompare(b.key));
  let n = 0;
  for (let i = sorted.length - 1; i >= 0; i--) {
    if (store.done[sorted[i].key]) n++; else break;
  }
  return n;
}

function totalDone() { return Object.keys(store.done).length; }

/* ===== صفحه‌ها ===== */
const $ = id => document.getElementById(id);
const screens = ['welcome', 'home', 'month', 'warmup', 'day'];
let currentScreen = 'welcome';
let currentMonth = 0;
let pendingSession = null;

function show(name) {
  screens.forEach(s => $('screen-' + s).classList.toggle('hidden', s !== name));
  currentScreen = name;
  window.scrollTo({ top: 0 });
}

/* ===== توست ===== */
let toastTimer;
function toast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.add('hidden'), 2400);
}

/* ===== مودال ===== */
function showModal({ emoji, title, lines = [], buttons = [{ label: 'باشه عزیزم 💕' }] }) {
  $('modalEmoji').textContent = emoji;
  $('modalTitle').textContent = title;
  $('modalBody').innerHTML = lines.map(l =>
    `<div class="line${l.big ? ' big-line' : ''}">${l.text}</div>`).join('');
  $('modalBtns').innerHTML = '';
  buttons.forEach(b => {
    const btn = document.createElement('button');
    btn.className = b.ghost ? 'btn-ghost' : 'btn-primary';
    btn.textContent = b.label;
    btn.onclick = () => { $('modal').classList.add('hidden'); if (b.onClick) b.onClick(); };
    $('modalBtns').appendChild(btn);
  });
  $('modal').classList.remove('hidden');
  burstConfetti();
}

/* ===== کانفتی ===== */
function burstConfetti() {
  const box = $('confetti');
  const colors = ['#ff8a3d', '#ff5ea8', '#a855f7', '#22c55e', '#fbbf24', '#38bdf8'];
  for (let i = 0; i < 60; i++) {
    const c = document.createElement('i');
    c.className = 'confetto';
    c.style.left = Math.random() * 100 + 'vw';
    c.style.background = colors[i % colors.length];
    c.style.animationDuration = 2.2 + Math.random() * 1.6 + 's';
    c.style.animationDelay = Math.random() * .5 + 's';
    box.appendChild(c);
    setTimeout(() => c.remove(), 4200);
  }
}

/* ===== صفحه اصلی ===== */
function renderHome() {
  $('todayLine').textContent = `امروز ${FA(TODAY_J.jd)} ${MONTH_NAMES[TODAY_J.jm - 1]} ${FA(TODAY_J.jy)} — ${WEEK_NAMES[NOW.getDay()]} 🌤️`;
  const ai = activeMonthIndex();
  const info = monthInfo(ai);
  $('statTotal').textContent = FA(totalDone());
  $('statMonth').textContent = `${FA(info.doneCount)}/${FA(info.total)}`;
  $('statStreak').textContent = FA(streakCount());
  renderCalendar(ai);
  renderMonthPanels();
}

/* ===== تقویم ===== */
let calY, calM;
function renderCalendar(i) {
  const info = monthInfo(i);
  calY = info.y; calM = info.m;
  $('calTitle').textContent = `${MONTH_NAMES[calM - 1]} ${FA(calY)}`;
  const isMin = (calY === store.start.y && calM === store.start.m);
  const maxInfo = monthInfo(2);
  const isMax = (calY === maxInfo.y && calM === maxInfo.m);
  $('calPrev').disabled = isMax;
  $('calNext').disabled = isMin;

  const len = monthLen(calY, calM);
  const first = j2g(calY, calM, 1);
  const offset = (new Date(first.gy, first.gm - 1, first.gd).getDay() + 1) % 7; // شنبه=0
  const grid = $('calGrid');
  grid.innerHTML = '';
  for (let b = 0; b < offset; b++) grid.insertAdjacentHTML('beforeend', '<div class="cal-cell off"></div>');
  for (let d = 1; d <= len; d++) {
    const g = j2g(calY, calM, d);
    const wd = new Date(g.gy, g.gm - 1, g.gd).getDay();
    const key = `${g.gy}-${String(g.gm).padStart(2, '0')}-${String(g.gd).padStart(2, '0')}`;
    const isWorkout = wd === 0 || wd === 5;
    const done = !!store.done[key];
    const isToday = key === TODAY_KEY;
    const cls = ['cal-cell'];
    if (isWorkout) cls.push('workout');
    if (done) cls.push('done');
    if (isToday) cls.push('today');
    grid.insertAdjacentHTML('beforeend', `<div class="${cls.join(' ')}">${FA(d)}</div>`);
  }
  const cells = offset + len;
  const rest = (7 - (cells % 7)) % 7;
  for (let b = 0; b < rest; b++) grid.insertAdjacentHTML('beforeend', '<div class="cal-cell off"></div>');
}

/* ===== پنل ماه‌ها ===== */
function renderMonthPanels() {
  const box = $('monthPanels');
  box.innerHTML = '';
  for (let i = 0; i < 3; i++) {
    const info = monthInfo(i);
    const active = i === activeMonthIndex() && !info.closed;
    let icon = '🔒', cls = 'locked', badge = '<span class="badge badge-gray">قفل</span>';
    if (info.closed) { icon = '✅'; cls = 'done-month'; badge = '<span class="badge badge-green">کامل شد</span>'; }
    else if (active) { icon = '🗓️'; cls = 'active-month'; badge = '<span class="badge">فعال</span>'; }
    const pct = info.total ? Math.round(info.doneCount / info.total * 100) : 0;
    const btn = document.createElement('button');
    btn.className = `month-card ${cls}`;
    btn.innerHTML = `
      <span class="month-icon">${icon}</span>
      <span class="month-info">
        <h3>${PROGRAMS[i].name} ${badge}</h3>
        <p>${PROGRAMS[i].sub} — ${FA(info.doneCount)} از ${FA(info.total)} جلسه</p>
        <span class="mini-bar"><i style="width:${pct}%"></i></span>
      </span>
      <span class="chev">‹</span>`;
    btn.onclick = () => {
      if (info.closed || active) openMonth(i);
      else toast('اول ماه قبل رو کامل کن تا این ماه باز بشه 💕');
    };
    box.appendChild(btn);
  }
}

/* ===== صفحه ماه ===== */
function openMonth(i) {
  currentMonth = i;
  const info = monthInfo(i);
  $('monthTitle').textContent = `${PROGRAMS[i].name} — ${MONTH_NAMES[info.m - 1]} ${FA(info.y)}`;
  const pct = info.total ? Math.round(info.doneCount / info.total * 100) : 0;
  $('monthProgress').style.width = pct + '%';
  $('monthLabel').textContent = `${FA(info.doneCount)} از ${FA(info.total)} جلسه انجام شده${info.closed ? ' — ماه کامل شد ✅' : ''}`;
  const banner = $('monthBanner');
  if (info.closed) {
    banner.classList.remove('hidden');
    banner.textContent = info.allDone
      ? `🎉 این ماه رو با افتخار کامل کردی! ${FA(info.doneCount)} جلسه تمام 💪`
      : `⏰ ماه تموم شد — ${FA(info.doneCount)} جلسه از ${FA(info.total)} رو انجام دادی 💕`;
  } else banner.classList.add('hidden');

  const list = $('sessionList');
  list.innerHTML = '';
  info.sessions.forEach(s => {
    const done = !!store.done[s.key];
    const isToday = s.key === TODAY_KEY;
    const isFuture = s.key > TODAY_KEY;
    const btn = document.createElement('button');
    btn.className = `session-card${done ? ' is-done' : ''}${isToday ? ' is-today' : ''}${isFuture ? ' is-future' : ''}`;
    const prog = PROGRAMS[s.mi];
    const focus = s.type === 'A' ? prog.focusA : prog.focusB;
    btn.innerHTML = `
      <span class="s-date"><b>${FA(s.day)}</b><span>${s.weekday}</span></span>
      <span class="s-info">
        <h4>جلسه ${s.type === 'A' ? 'اول' : 'دوم'} ${done ? '✅' : isToday ? '— امروز!' : ''}</h4>
        <p>${focus}</p>
      </span>
      <span class="s-status ${done ? 'ok' : ''}">${done ? '✓' : isFuture ? '⏳' : '▶'}</span>`;
    if (isFuture) {
      btn.onclick = () => toast('هنوز نرسیده، صبور باشی 🌸');
    } else {
      btn.onclick = () => {
        pendingSession = s;
        if (store.warmed[s.key]) runCountdown(s);
        else openWarmup();
      };
    }
    list.appendChild(btn);
  });
  show('month');
}

/* ===== ویدیو: اتوپلای بی‌صدا هنگام دیده شدن ===== */
let videoObserver = null;
function setupVideos(root) {
  if (videoObserver) videoObserver.disconnect();
  const vids = [...root.querySelectorAll('video.ex-video')];
  videoObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      const v = e.target;
      if (e.isIntersecting && e.intersectionRatio >= 0.45) {
        vids.forEach(o => { if (o !== v) o.pause(); });
        v.muted = true;
        v.play().catch(() => {});
      } else {
        v.pause();
      }
    });
  }, { threshold: [0, 0.45] });
  vids.forEach(v => {
    v.muted = true;
    videoObserver.observe(v);
    v.onclick = () => { v.paused ? v.play().catch(() => {}) : v.pause(); };
  });
}

function videoHTML(src) {
  return `<div class="video-wrap"><video class="ex-video" src="${src}" muted loop playsinline preload="metadata"></video></div>`;
}

/* ===== گرم‌کردن ===== */
let warmupFrom = 'month';
function openWarmup() {
  warmupFrom = currentScreen;
  const box = $('warmupList');
  box.innerHTML = '';
  warmup.forEach((w, i) => {
    const card = document.createElement('div');
    card.className = 'ex-card';
    card.innerHTML = `
      <div class="ex-head">
        <span class="ex-num">${i + 1}</span>
        <span class="ex-names"><h4>${w.name}</h4><small>${w.time}</small></span>
      </div>
      <p class="ex-note">💡 ${w.note}</p>
      ${videoHTML(w.video)}
      <a class="video-link" href="${w.page}" target="_blank" rel="noopener">مشاهده در فیتامین ↗</a>`;
    box.appendChild(card);
  });
  setupVideos(box);
  $('warmupBack').onclick = () => {
    if (warmupFrom === 'month') openMonth(currentMonth);
    else { show('home'); renderHome(); }
  };
  show('warmup');
}

/* ===== شمارش معکوس ۱۰ تا ۱ ===== */
function runCountdown(session) {
  const cd = $('countdown'), num = $('cdNum'), txt = $('cdText');
  cd.classList.remove('hidden');
  let n = 10;
  num.textContent = FA(n);
  txt.textContent = 'نفس بگیر... 🌬️';
  const tick = setInterval(() => {
    n--;
    if (n >= 1) {
      num.textContent = FA(n);
      txt.textContent = n <= 3 ? 'آماده‌ای؟ 💥' : 'نفس بگیر... 🌬️';
    } else {
      clearInterval(tick);
      num.textContent = '💪';
      txt.textContent = 'آفرین! برو بترکونی! 🔥';
      setTimeout(() => {
        cd.classList.add('hidden');
        if (session) { store.warmed[session.key] = true; save(); openDay(session); }
        else { show('home'); renderHome(); toast('گرم کردی! آماده هر جلسه‌ای هستی 💪'); }
      }, 1900);
    }
  }, 950);
}

/* ===== صفحه تمرین ===== */
let daySession = null;
let dayChecks = [];
function openDay(s) {
  daySession = s;
  const prog = PROGRAMS[s.mi];
  const isA = s.type === 'A';
  const list = isA ? prog.A : prog.B;
  const cardio = isA ? prog.cardioA : prog.cardioB;
  dayChecks = list.map(() => false);
  $('dayHead').innerHTML = `
    <h2>جلسه ${isA ? 'اول' : 'دوم'} — ${s.weekday} ${FA(s.day)} ${MONTH_NAMES[s.jm - 1]}</h2>
    <span class="focus-chip">${isA ? prog.focusA : prog.focusB}</span>
    <p>${FA(list.length)} حرکت${cardio ? ' + هوازی' : ''} | استراحت ${prog.rest} ⏱️</p>`;
  const box = $('exerciseList');
  box.innerHTML = '';

  list.forEach((ex, i) => {
    const card = document.createElement('div');
    card.className = 'ex-card';
    card.innerHTML = `
      <div class="ex-head">
        <span class="ex-num">${i + 1}</span>
        <span class="ex-names"><h4>${ex.name}</h4><small>${ex.en}</small></span>
        <span class="sets-badge">${ex.sets}</span>
      </div>
      <p class="ex-note">💡 ${ex.note}</p>
      ${videoHTML(ex.video)}
      <a class="video-link" href="${ex.page}" target="_blank" rel="noopener">مشاهده در فیتامین ↗</a>
      <div class="ex-foot">
        <span class="done-label">انجام شد؟</span>
        <button class="check-btn" aria-label="تیک">✓</button>
      </div>`;
    const btn = card.querySelector('.check-btn');
    btn.onclick = () => {
      dayChecks[i] = !dayChecks[i];
      btn.classList.toggle('checked', dayChecks[i]);
      card.classList.toggle('is-checked', dayChecks[i]);
      updateFinishBtn();
    };
    box.appendChild(card);
  });

  // بخش هوازی
  if (cardio) {
    const c = document.createElement('div');
    c.className = 'ex-card cardio-card';
    c.innerHTML = `
      <div class="ex-head">
        <span class="ex-num cardio-num">❤️</span>
        <span class="ex-names"><h4>بخش هوازی و ریتمیک</h4><small>${FA(cardio.items.length)} حرکت × ۱ دقیقه</small></span>
      </div>
      ${cardio.items.map((it, j) => `
        <div class="cardio-row">
          <span class="cardio-idx">${FA(j + 1)}</span>
          <span class="cardio-name"><b>${it.name}</b><small>${it.time}</small></span>
          <a class="video-link cardio-link" href="${it.page}" target="_blank" rel="noopener">ویدیو ↗</a>
        </div>`).join('')}
      <p class="ex-note cycle-note">🔁 ${cardio.cycle} شدت طوری باشه که هنوز بتونی جمله کوتاهی صحبت کنی.</p>`;
    box.appendChild(c);
  }

  // تمرین‌های کمکی زانو
  if (prog.knee) {
    const k = document.createElement('div');
    k.className = 'ex-card knee-card';
    k.innerHTML = `
      <div class="ex-head">
        <span class="ex-num knee-num">🦵</span>
        <span class="ex-names"><h4>تمرین‌های کمکی تقویت زانو</h4><small>بدون درد انجام بده</small></span>
      </div>
      ${KNEE_HELP.map((ex, j) => `
        <div class="knee-item">
          <div class="knee-head"><b>${FA(j + 1)}. ${ex.name}</b><span class="sets-badge">${ex.sets}</span></div>
          <p class="ex-note">💡 ${ex.note}</p>
          ${videoHTML(ex.video)}
        </div>`).join('')}
      <p class="ex-note cycle-note">⚠️ فعلاً از لانج، پرش، اسکوات عمیق و حرکاتی که زانو را اذیت می‌کنند دوری کن. اگر تمرینی درد ایجاد کرد، متوقفش کن.</p>`;
    box.appendChild(k);
  }

  setupVideos(box);
  $('finishBtn').disabled = !dayChecks.every(Boolean);
  show('day');
}
function updateFinishBtn() {
  $('finishBtn').disabled = !dayChecks.every(Boolean);
}

/* ===== پایان تمرین ===== */
$('finishBtn').onclick = () => {
  if (!daySession) return;
  store.done[daySession.key] = true;
  save();
  const info = monthInfo(currentMonth);
  const total = totalDone();
  const monthComplete = info.closed;
  if (monthComplete) {
    showModal({
      emoji: '🏆',
      title: 'ماه کامل شد! 🎉',
      lines: [
        { text: 'این ماه رو با افتخار تموم کردی عزیزم! 💖', big: true },
        { text: `📅 جلسات انجام‌شده: ${FA(info.doneCount)} از ${FA(info.total)} ✅` },
        { text: `🔥 کل روزهای تمرینت: ${FA(total)} روز` },
        { text: currentMonth < 2 ? 'ماه بعدی الان باز شد — آماده‌ای بری بعدی؟ 💪' : 'سه ماه رو کامل کردی! تو قهرمانی! 🏅', big: true },
      ],
      buttons: [
        ...(currentMonth < 2 ? [{ label: 'بریم بعدی! 🌸', onClick: () => openMonth(currentMonth + 1) }] : []),
        { label: 'خروجی من 📊', onClick: () => $('statsBtn').click() },
        { label: 'خونه 🏠', ghost: true, onClick: () => { show('home'); renderHome(); } },
      ],
    });
  } else {
    showModal({
      emoji: '🎉',
      title: 'آفرین! برو بترکونی! 🔥',
      lines: [
        { text: `امروز رو ترکوندی عزیزم! 💪`, big: true },
        { text: `📅 این ماه: ${FA(info.doneCount)} از ${FA(info.total)} جلسه ✅` },
        { text: `🔥 کل روزهای تمرینت: ${FA(total)} روز` },
        { text: 'به خودت افتخار کن 💖' },
      ],
      buttons: [{ label: 'بازگشت به ماه', onClick: () => openMonth(currentMonth) }],
    });
  }
  pendingSession = null;
  renderHome();
};

/* ===== خروجی‌ها: CSV / JSON / تقویم گوشی ===== */
function downloadFile(name, content, mime) {
  const blob = new Blob([content], { type: mime });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
}

function buildRows() {
  const rows = [];
  for (let i = 0; i < 3; i++) {
    const info = monthInfo(i);
    info.allSessions.forEach(s => {
      rows.push({
        tarikh: `${FA(s.jy)}/${FA(String(s.jm).padStart(2, '0'))}/${FA(String(s.day).padStart(2, '0'))}`,
        miladi: s.key,
        rooz: s.weekday,
        mah: PROGRAMS[i].name,
        jalse: s.type === 'A' ? 'جلسه اول' : 'جلسه دوم',
        vaziat: store.done[s.key] ? 'انجام شده' : 'انجام نشده',
      });
    });
  }
  return rows;
}

function exportCSV() {
  const rows = buildRows();
  const header = ['تاریخ شمسی', 'تاریخ میلادی', 'روز هفته', 'ماه', 'جلسه', 'وضعیت'];
  const lines = [header.join(',')];
  rows.forEach(r => lines.push([r.tarikh, r.miladi, r.rooz, r.mah, r.jalse, r.vaziat].join(',')));
  lines.push('');
  lines.push(`کل روزهای تمرین,${totalDone()}`);
  for (let i = 0; i < 3; i++) {
    const info = monthInfo(i);
    lines.push(`${PROGRAMS[i].name},${info.doneCount} از ${info.total}`);
  }
  downloadFile('برنامه-تمرین-من.csv', '\uFEFF' + lines.join('\n'), 'text/csv;charset=utf-8');
  toast('فایل CSV ذخیره شد 📥');
}

function exportJSON() {
  const data = {
    exportDate: TODAY_KEY,
    totalDaysTrained: totalDone(),
    streak: streakCount(),
    months: [0, 1, 2].map(i => {
      const info = monthInfo(i);
      return {
        month: PROGRAMS[i].name,
        weeks: PROGRAMS[i].sub,
        done: info.doneCount,
        total: info.total,
        closed: info.closed,
        sessions: info.allSessions.map(s => ({
          date: s.key,
          dateJalali: `${s.jy}/${s.jm}/${s.day}`,
          weekday: s.weekday,
          type: s.type === 'A' ? 'A (یکشنبه)' : 'B (جمعه)',
          done: !!store.done[s.key],
        })),
      };
    }),
  };
  downloadFile('برنامه-تمرین-من.json', JSON.stringify(data, null, 2), 'application/json');
  toast('فایل JSON ذخیره شد 📦');
}

function exportICS() {
  const pad = n => String(n).padStart(2, '0');
  const events = [];
  for (let i = 0; i < 3; i++) {
    monthInfo(i).allSessions.forEach(s => {
      const dt = s.key.replace(/-/g, '');
      events.push([
        'BEGIN:VEVENT',
        `UID:${s.key}-${s.type}@fitness`,
        `DTSTAMP:${TODAY_KEY.replace(/-/g, '')}T000000Z`,
        `DTSTART;VALUE=DATE:${dt}`,
        `DTEND;VALUE=DATE:${dt}`,
        `SUMMARY:💪 تمرین خانگی — ${PROGRAMS[s.mi].name} جلسه ${s.type === 'A' ? 'اول' : 'دوم'}`,
        'DESCRIPTION:یکشنبه و جمعه — برنامه تمرینی خانگی',
        'BEGIN:VALARM',
        'TRIGGER:-PT2H',
        'ACTION:DISPLAY',
        'DESCRIPTION:امروز جلسه تمرین داری! 💪',
        'END:VALARM',
        'END:VEVENT',
      ].join('\r\n'));
    });
  }
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//fitness-program//FA',
    'CALSCALE:GREGORIAN',
    ...events,
    'END:VCALENDAR',
  ].join('\r\n');
  downloadFile('تقویم-تمرین.ics', ics, 'text/calendar;charset=utf-8');
  toast('فایل تقویم ذخیره شد — توی گوشی باز کن 🗓️');
}

/* ===== خروجی آمار ===== */
$('statsBtn').onclick = () => {
  const lines = [{ text: `🔥 کل روزهای تمرین: ${FA(totalDone())} روز`, big: true }];
  for (let i = 0; i < 3; i++) {
    const info = monthInfo(i);
    lines.push({ text: `📅 ${PROGRAMS[i].name}: ${FA(info.doneCount)} از ${FA(info.total)} جلسه${info.closed ? ' ✅' : ''}` });
  }
  lines.push({ text: `⚡ رکورد جلسات پیوسته: ${FA(streakCount())}` });
  lines.push({ text: `💬 ${QUOTES[Math.floor(Math.random() * QUOTES.length)]}` });
  showModal({
    emoji: '🏆', title: 'خروجی تمرین من', lines,
    buttons: [
      { label: '📥 خروجی CSV', onClick: exportCSV },
      { label: '📦 خروجی JSON', onClick: exportJSON },
      { label: '🗓️ افزودن به تقویم گوشی', onClick: exportICS },
      { label: 'بستن', ghost: true },
    ],
  });
};

/* ===== رویدادها ===== */
$('welcomeBtn').onclick = () => { show('home'); renderHome(); };
document.querySelectorAll('[data-warmup]').forEach(b => {
  b.onclick = () => { if (!pendingSession) pendingSession = nextUndoneSession(); openWarmup(); };
});
$('startWorkoutBtn').onclick = () => runCountdown(pendingSession);
document.querySelectorAll('[data-goto]').forEach(b => {
  b.onclick = () => {
    const to = b.dataset.goto;
    if (to === 'home') { show('home'); renderHome(); }
    else if (to === 'month') openMonth(currentMonth);
  };
});
$('calPrev').onclick = () => { const t = addMonths(calY, calM, -1); calY = t.y; calM = t.m; jumpCal(); };
$('calNext').onclick = () => { const t = addMonths(calY, calM, 1); calY = t.y; calM = t.m; jumpCal(); };
function jumpCal() {
  for (let i = 0; i < 3; i++) {
    const info = monthInfo(i);
    if (info.y === calY && info.m === calM) { renderCalendar(i); return; }
  }
  renderCalendar(activeMonthIndex());
}

/* ===== PWA ===== */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
let deferredPrompt = null;
const installBtn = document.getElementById('installBtn');
if (installBtn) {
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredPrompt = e; installBtn.classList.remove('hidden'); });
  installBtn.onclick = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    installBtn.classList.add('hidden');
  };
}

/* ===== اعلان‌های تمرین (روز تمرین + شب قبل) ===== */
const NOTIF_KEY = 'fit_notif_v1';
let notifState = (() => {
  try { return JSON.parse(localStorage.getItem(NOTIF_KEY)) || {}; } catch (e) { return {}; }
})();
const saveNotif = () => localStorage.setItem(NOTIF_KEY, JSON.stringify(notifState));
let notifTimers = [];

function clearNotifTimers() { notifTimers.forEach(clearTimeout); notifTimers = []; }

function fireNotif(title, body, tag) {
  try {
    new Notification(title, {
      body, tag, dir: 'rtl', lang: 'fa',
      icon: 'icons/icon-192.png', badge: 'icons/icon-192.png',
    });
  } catch (e) {}
}

function upcomingSessions(days) {
  const limit = Date.now() + days * 864e5;
  const list = [];
  for (let i = 0; i < 3; i++) monthInfo(i).allSessions.forEach(s => {
    if (s.key >= TODAY_KEY && !store.done[s.key]) list.push(s);
  });
  list.sort((a, b) => a.key.localeCompare(b.key));
  return list.filter(s => new Date(s.key + 'T23:59:59').getTime() <= limit);
}

function scheduleNotifications() {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  clearNotifTimers();
  const now = Date.now();
  // حداکثر ۲۴ روز جلوتر (محدودیت setTimeout) — در هر بازدید دوباره برنامه‌ریزی می‌شه
  upcomingSessions(23).forEach(s => {
    // یادآور شب قبل ساعت ۲۰
    const eve = new Date(s.key + 'T00:00:00');
    eve.setDate(eve.getDate() - 1); eve.setHours(20, 0, 0, 0);
    const tEve = eve.getTime() - now;
    if (tEve > 0) notifTimers.push(setTimeout(() => {
      if (!store.done[s.key]) fireNotif('فردا جلسه تمرین داری 🗓️', 'شب خوب بخواب تا فردا پر انرژی باشی 😴💕', 'eve-' + s.key);
    }, tEve));
    // اعلان روز تمرین ساعت ۱۰
    const day = new Date(s.key + 'T00:00:00'); day.setHours(10, 0, 0, 0);
    const tDay = day.getTime() - now;
    if (tDay > 0) notifTimers.push(setTimeout(() => {
      if (!store.done[s.key]) fireNotif('امروز جلسه تمرین داری! 💪', `${s.weekday} ${FA(s.day)} — برنامه رو باز کن، منتظرتم! ❤️`, 'day-' + s.key);
    }, tDay));
  });
}

function notifyTodayIfDue() {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  const todays = [];
  for (let i = 0; i < 3; i++) monthInfo(i).allSessions.forEach(s => { if (s.key === TODAY_KEY) todays.push(s); });
  if (!todays.length || store.done[TODAY_KEY] || notifState.today === TODAY_KEY) return;
  const h = NOW.getHours();
  if (h >= 9) {
    fireNotif('امروز جلسه تمرین داری! 💪', 'روز تمرینته — برو ترکونش عزیزم! 🔥', 'today-' + TODAY_KEY);
    notifState.today = TODAY_KEY; saveNotif();
  }
}

const notifyBtn = document.getElementById('notifyBtn');
const notifyHint = document.getElementById('notifyHint');
function updateNotifyBtn() {
  if (!notifyBtn) return;
  if (!('Notification' in window)) { notifyBtn.classList.add('hidden'); return; }
  if (Notification.permission === 'granted') {
    notifyBtn.textContent = '🔔 اعلان تمرین فعاله ✅';
    notifyBtn.disabled = true;
    notifyBtn.style.opacity = '.7';
    notifyHint.classList.remove('hidden');
    scheduleNotifications();
    notifyTodayIfDue();
  } else if (Notification.permission === 'default') {
    notifyBtn.classList.remove('hidden');
  } else {
    notifyBtn.classList.add('hidden');
  }
}
if (notifyBtn) notifyBtn.onclick = () => {
  Notification.requestPermission().then(p => {
    if (p === 'granted') {
      updateNotifyBtn();
      toast('عالی! دیگه تمرینت یادت نمیره 🔔');
    } else toast('اجازه اعلان داده نشد 😔');
  });
};
// به‌روزرسانی وقتی به تب برمی‌گردد
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) { notifyTodayIfDue(); scheduleNotifications(); }
});

/* ===== شروع ===== */
updateNotifyBtn();
show('welcome');