export type Pillar = "budget" | "clinical" | "compliance" | "satisfaction";

export type Impact = Record<Pillar, number>;

export type Lang = "fa" | "en";

export type CardCopy = {
  title: string;
  body: string;
  choices: [string, string];
};

export type Scenario = {
  role: { fa: string; en: string };
  fa: CardCopy;
  en: CardCopy;
  impact: [Impact, Impact];
};

export const PILLARS: { key: Pillar; fa: string; en: string; bar: string }[] = [
  { key: "budget", fa: "بودجه", en: "Budget", bar: "bg-gold" },
  { key: "clinical", fa: "بالینی", en: "Clinical", bar: "bg-green" },
  { key: "compliance", fa: "مقررات", en: "Rules", bar: "bg-blue" },
  { key: "satisfaction", fa: "رضایت", en: "People", bar: "bg-red" },
];

const imp = (
  budget: number,
  clinical: number,
  compliance: number,
  satisfaction: number,
): Impact => ({ budget, clinical, compliance, satisfaction });

export const SCENARIOS: Scenario[] = [
  {
    role: { fa: "پزشک اورژانس", en: "ER doctor" },
    fa: {
      title: "فقط یک تخت آی‌سی‌یو",
      body: "سه بیمار بدحال با هم رسیده‌اند و یک تخت خالی مانده. خانواده یکی از آن‌ها فشار سیاسی می‌آورد.",
      choices: ["تخت را فقط بر اساس شدت بیماری می‌دهم.", "اولویت را به بیمار دارای نفوذ می‌دهم."],
    },
    en: {
      title: "One ICU bed left",
      body: "Three critical patients arrived together. One family is applying political pressure.",
      choices: ["Assign the bed by medical severity.", "Give priority to the connected patient."],
    },
    impact: [imp(0, 10, 7, -12), imp(-12, -7, -9, 9)],
  },
  {
    role: { fa: "فروشنده تجهیزات", en: "Supplier" },
    fa: {
      title: "دستگاه ارزان‌تر",
      body: "مانیتورها با تخفیف خوب پیشنهاد شده‌اند، ولی دقت‌شان از استاندارد فعلی کمتر است.",
      choices: ["می‌خرم تا فشار بودجه کم شود.", "رد می‌کنم و استاندارد را نگه می‌دارم."],
    },
    en: {
      title: "Cheaper monitors",
      body: "A supplier offers a steep discount. Accuracy is a step below the current standard.",
      choices: ["Buy them and ease the budget.", "Decline and keep the standard."],
    },
    impact: [imp(14, -11, -7, -3), imp(-5, 6, 9, 2)],
  },
  {
    role: { fa: "پرستار مسئول", en: "Head nurse" },
    fa: {
      title: "پرستاران فرسوده‌اند",
      body: "اضافه‌کاری اورژانس به حد خطر رسیده و چند نفر مرخصی استعلاجی خواسته‌اند.",
      choices: ["نیروی موقت با هزینه بالا می‌گیرم.", "شیفت فشرده را با پاداش کوچک ادامه می‌دهم."],
    },
    en: {
      title: "Nurses are burning out",
      body: "Emergency overtime is critical and several nurses have asked for sick leave.",
      choices: ["Hire temporary staff at a high cost.", "Keep the tight roster with a small bonus."],
    },
    impact: [imp(-15, 9, 3, 13), imp(-3, -9, -5, -14)],
  },
  {
    role: { fa: "جراح ارشد", en: "Chief surgeon" },
    fa: {
      title: "نزدیک بود اشتباه شود",
      body: "عمل تقریباً روی بیمار اشتباه شروع شد و متوقف گردید. جراح نمی‌خواهد موضوع رسمی شود.",
      choices: ["پرونده را رسمی ثبت می‌کنم.", "موضوع را فقط داخل تیم حل می‌کنم."],
    },
    en: {
      title: "A near miss in theatre",
      body: "The wrong procedure almost started. The surgeon wants it kept unofficial.",
      choices: ["File an official report.", "Settle it inside the team."],
    },
    impact: [imp(-2, 6, 13, -9), imp(1, -3, -14, 5)],
  },
  {
    role: { fa: "مدیر مالی", en: "Finance lead" },
    fa: {
      title: "بیمه بستری کوتاه می‌خواهد",
      body: "میانگین روز بستری باید کم شود. پزشکان از ترخیص زودرس نگران‌اند.",
      choices: ["ترخیص سریع‌تر را اجرا می‌کنم.", "معیار بالینی فعلی را حفظ می‌کنم."],
    },
    en: {
      title: "Insurers want shorter stays",
      body: "Average length of stay must drop. Clinicians fear early discharge.",
      choices: ["Start the faster discharge rule.", "Keep the current clinical bar."],
    },
    impact: [imp(12, -12, -4, -5), imp(-9, 8, 6, 3)],
  },
  {
    role: { fa: "خیر", en: "Donor" },
    fa: {
      title: "کمک بزرگ، شرط‌دار",
      body: "خیری مبلغ خوبی می‌دهد، به شرطی که گروه خاصی در پذیرش اولویت داشته باشد.",
      choices: ["می‌پذیرم تا پول وارد شود.", "رد می‌کنم؛ عدالت مهم‌تر است."],
    },
    en: {
      title: "A gift with strings",
      body: "A donor will fund a ward if one group jumps the admission queue.",
      choices: ["Accept and take the money.", "Refuse. Fairness comes first."],
    },
    impact: [imp(16, -2, -6, 4), imp(-3, 2, 8, -3)],
  },
  {
    role: { fa: "بازرس", en: "Inspector" },
    fa: {
      title: "بازرسی بدون خبر",
      body: "تیم نظارت سرزده آمده و چند ناسازگاری کوچک پیدا کرده است.",
      choices: ["با شفافیت کامل همکاری می‌کنم.", "موارد را کم‌اهمیت نشان می‌دهم."],
    },
    en: {
      title: "Unannounced inspection",
      body: "Regulators walked in and found several small gaps.",
      choices: ["Cooperate in full.", "Play the findings down."],
    },
    impact: [imp(-3, 1, 10, -2), imp(0, -1, -11, 1)],
  },
  {
    role: { fa: "روابط عمومی", en: "Communications" },
    fa: {
      title: "شکایت در حال پخش است",
      body: "یک بیمار تجربه بدش را منتشر کرده و پست دارد دیده می‌شود.",
      choices: ["فوری عذرخواهی رسمی می‌کنم.", "ساکت می‌مانم تا موج بخوابد."],
    },
    en: {
      title: "A complaint is spreading",
      body: "A patient posted a bad experience and it is picking up views.",
      choices: ["Post a formal apology now.", "Stay quiet until it fades."],
    },
    impact: [imp(-2, 0, 4, 7), imp(0, 0, -3, -9)],
  },
  {
    role: { fa: "پزشک مراقبت ویژه", en: "Intensivist" },
    fa: {
      title: "داروی حیاتی نایاب است",
      body: "داروی بخش ویژه تمام شده. جایگزین موجود خیلی گران است.",
      choices: ["جایگزین گران را همین حالا می‌خرم.", "موجودی را سهمیه‌بندی می‌کنم."],
    },
    en: {
      title: "A vital drug is gone",
      body: "The ICU medicine is out. The substitute costs far more.",
      choices: ["Buy the expensive substitute now.", "Ration what is left."],
    },
    impact: [imp(-13, 8, 4, 6), imp(2, -6, -2, -4)],
  },
  {
    role: { fa: "سرپرستار شب", en: "Night lead" },
    fa: {
      title: "شیفت شب خالی مانده",
      body: "چند پرستار شب استعفا داده‌اند و جایگزین به‌سختی پیدا می‌شود.",
      choices: ["پاداش ویژه شب‌کاری می‌گذارم.", "از روزکارها می‌خواهم شب بمانند."],
    },
    en: {
      title: "The night shift is thin",
      body: "Several night nurses quit and replacements are scarce.",
      choices: ["Offer a real night bonus.", "Ask day staff to cover nights."],
    },
    impact: [imp(-10, 4, 1, 9), imp(-1, -4, -2, -10)],
  },
  {
    role: { fa: "همراه بیمار", en: "Family" },
    fa: {
      title: "دارویی خارج از پروتکل",
      body: "خانواده اصرار دارد دارویی داده شود که هنوز در پروتکل بیمارستان نیست.",
      choices: ["پروتکل را توضیح می‌دهم و اجرا می‌کنم.", "با مسئولیت خودم اجازه محدود می‌دهم."],
    },
    en: {
      title: "A drug off protocol",
      body: "The family insists on a medicine the hospital has not approved.",
      choices: ["Explain the protocol and hold the line.", "Allow limited use on my authority."],
    },
    impact: [imp(0, 2, 7, -8), imp(-1, -1, -10, 7)],
  },
  {
    role: { fa: "هیئت مدیره", en: "Board" },
    fa: {
      title: "ادغام دو بخش",
      body: "برای کم کردن هزینه، دو بخش خلوت باید یکی شوند. کارکنان نگران شغل‌اند.",
      choices: ["ادغام را انجام می‌دهم.", "ساختار فعلی را نگه می‌دارم."],
    },
    en: {
      title: "Merge two wards",
      body: "Two quiet wards should combine to cut cost. Staff fear for their jobs.",
      choices: ["Go ahead with the merger.", "Keep the current structure."],
    },
    impact: [imp(10, -3, 0, -8), imp(-4, 1, 0, 5)],
  },
  {
    role: { fa: "پزشک تازه‌کار", en: "Junior doctor" },
    fa: {
      title: "داروی اشتباه نوشته شد",
      body: "نسخه غلط بود و پیش از تزریق جلوی آن گرفته شد.",
      choices: ["ثبت می‌کنم و آموزش اجباری می‌گذارم.", "با تذکر شفاهی پرونده را می‌بندم."],
    },
    en: {
      title: "The wrong drug was ordered",
      body: "A bad order was caught before it was given.",
      choices: ["Log it and require retraining.", "Close it with a verbal warning."],
    },
    impact: [imp(-1, 4, 8, -2), imp(0, -2, -5, 3)],
  },
  {
    role: { fa: "داروخانه", en: "Pharmacy" },
    fa: {
      title: "قیمت دارو جهش کرد",
      body: "چند داروی پرمصرف یک‌شبه گران شده و بودجه ماه تحت فشار است.",
      choices: ["از بودجه بخش‌های دیگر جابه‌جا می‌کنم.", "مصرف را سخت‌گیرانه‌تر می‌کنم."],
    },
    en: {
      title: "Drug prices jumped",
      body: "Several high-use medicines got much more expensive overnight.",
      choices: ["Move money from other budgets.", "Tighten who can prescribe them."],
    },
    impact: [imp(-7, 2, 0, -1), imp(3, -3, 2, -2)],
  },
  {
    role: { fa: "تأمین‌کننده", en: "Vendor" },
    fa: {
      title: "ونتیلاتور دیر می‌رسد",
      body: "تحویل دستگاه تنفسی دو ماه عقب افتاده و صف بیماران تنفسی بلند است.",
      choices: ["از فروشنده دیگر، گران‌تر می‌خرم.", "با ظرفیت فعلی صبر می‌کنم."],
    },
    en: {
      title: "Ventilators are late",
      body: "The breathing machines are two months behind and the queue is growing.",
      choices: ["Buy from another vendor at a premium.", "Wait and stretch current capacity."],
    },
    impact: [imp(-12, 6, 1, 3), imp(1, -5, 0, -2)],
  },
];

export const CRISES: Scenario[] = [
  {
    role: { fa: "ایمنی", en: "Safety" },
    fa: {
      title: "آتش کوچک در انبار دارو",
      body: "بخشی از موجودی سوخت. باید همین حالا تصمیم بگیری.",
      choices: ["فوری از بیمارستان‌های همسایه می‌خرم.", "باقی‌مانده را سهمیه می‌کنم."],
    },
    en: {
      title: "A small pharmacy fire",
      body: "Part of the stock is ruined. You have to decide now.",
      choices: ["Buy replacements from nearby hospitals.", "Ration what survived."],
    },
    impact: [imp(-12, 5, 2, 3), imp(-1, -7, -1, -5)],
  },
  {
    role: { fa: "کارکنان", en: "Staff" },
    fa: {
      title: "تجمع پشت در اورژانس",
      body: "پرستاران به خاطر فشار کار جمع شده‌اند و شیفت بعدی در خطر است.",
      choices: ["امتیاز موقت می‌دهم و جلسه می‌گذارم.", "از مسیر اداری خواستار بازگشت به کار می‌شوم."],
    },
    en: {
      title: "Staff gathered outside ER",
      body: "Nurses are protesting the workload and the next shift is at risk.",
      choices: ["Offer a temporary concession and talk.", "Order a return to work through HR."],
    },
    impact: [imp(-9, 2, 0, 12), imp(0, -4, 1, -11)],
  },
  {
    role: { fa: "روابط عمومی", en: "Communications" },
    fa: {
      title: "ویدیو در حال وایرال شدن",
      body: "برخورد تند یک همکار با بیمار دارد دست‌به‌دست می‌شود.",
      choices: ["بیانیه و اقدام انضباطی اعلام می‌کنم.", "سعی می‌کنم خبر را کوچک نشان دهم."],
    },
    en: {
      title: "A video is going viral",
      body: "A harsh exchange with a patient is being shared widely.",
      choices: ["Issue a statement and discipline the staff.", "Try to shrink the story."],
    },
    impact: [imp(-2, 0, 6, 5), imp(0, -1, -7, -8)],
  },
  {
    role: { fa: "تأسیسات", en: "Facilities" },
    fa: {
      title: "برق بخش ویژه قطع شد",
      body: "ژنراتور دیر وارد مدار شد. چند دقیقه بدون برق گذشت.",
      choices: ["بودجه تعمیر فوری ژنراتور را آزاد می‌کنم.", "با یک گزارش کوتاه موضوع را می‌بندم."],
    },
    en: {
      title: "ICU power dropped",
      body: "The generator was late. The ward sat dark for minutes.",
      choices: ["Release emergency repair money.", "Close it with a short report."],
    },
    impact: [imp(-8, 3, 5, 1), imp(0, -2, -6, -1)],
  },
  {
    role: { fa: "حراست", en: "Compliance" },
    fa: {
      title: "شایعه زیرمیزی",
      body: "گفته می‌شود در یک بخش پول غیررسمی گرفته می‌شود. مدرک قطعی نیست.",
      choices: ["بررسی محرمانه را همین امروز شروع می‌کنم.", "تا سند محکم‌تر صبر می‌کنم."],
    },
    en: {
      title: "A bribery rumor",
      body: "Someone says a ward is taking informal payments. Proof is thin.",
      choices: ["Open a confidential review today.", "Wait for harder evidence."],
    },
    impact: [imp(-2, 0, 9, -3), imp(0, 0, -8, 1)],
  },
  {
    role: { fa: "حقوقی", en: "Legal" },
    fa: {
      title: "تهدید به شکایت",
      body: "خانواده می‌گوید به‌خاطر تأخیر درمان به دادگاه می‌رود.",
      choices: ["جلسه شفاف می‌گذارم و در صورت لزوم جبران می‌کنم.", "پرونده را فقط به واحد حقوقی می‌سپارم."],
    },
    en: {
      title: "They will sue",
      body: "A family says the delay in care is going to court.",
      choices: ["Meet them and compensate if it is fair.", "Hand it only to legal."],
    },
    impact: [imp(-6, 1, 4, 6), imp(-1, 0, 2, -5)],
  },
  {
    role: { fa: "مالی", en: "Finance" },
    fa: {
      title: "بیمه پول را دیر می‌دهد",
      body: "مطالبات چند هفته عقب افتاده و نقدینگی تنگ شده است.",
      choices: ["از ذخیره احتیاطی استفاده می‌کنم.", "هزینه‌های غیرضروری را موقتاً می‌بندم."],
    },
    en: {
      title: "The insurer is late",
      body: "Claims are weeks behind and cash is tight.",
      choices: ["Draw on the reserve.", "Freeze nonessential spending."],
    },
    impact: [imp(-5, 0, 1, -1), imp(4, -2, 0, -4)],
  },
];

export const COPY = {
  fa: {
    app: "دکتر رئیس",
    ready: "آماده تصمیم؟",
    daily: "چالش امروز",
    dailyHint: "یک تصمیم سخت، همین حالا",
    play: "شروع",
    resumeTitle: "ادامه بده",
    resumeEmpty: "هنوز بازی نیمه‌کاری نداری",
    resumeBody: "بازی ذخیره‌شده",
    sections: "بخش‌ها",
    start: "بازی تازه",
    settings: "تنظیمات",
    about: "درباره",
    record: "رکورد",
    home: "خانه",
    score: "امتیاز",
    turn: "نوبت",
    crisis: "رویداد ناگهانی",
    over: "بیمارستان از پا درآمد",
    again: "دوباره",
    menu: "منو",
    survived: "نوبت‌های دوام",
    best: "بهترین امتیاز",
    none: "هنوز رکوردی نیست",
    sound: "صدای بازی",
    vibrate: "لرزش",
    visual: "هشدار چشمک‌زن",
    dark: "حالت شب",
    lang: "زبان",
    clear: "پاک کردن ذخیره",
    cleared: "ذخیره پاک شد",
    newRound: "دور تازه‌ای از تصمیم‌ها شروع شد",
    aboutTitle: "دکتر رئیس چیست؟",
    about1:
      "در دکتر رئیس نقش مدیر یک بیمارستان را بر عهده می‌گیری. هر روز با تصمیم‌های سختی روبه‌رو می‌شوی که مستقیماً روی چهار شاخص اصلی اثر می‌گذارند: بودجه، کیفیت بالینی، رعایت مقررات و رضایت بیماران و کارکنان.",
    about2:
      "هیچ انتخاب کاملاً درستی وجود ندارد. هر گزینه یک شاخص را تقویت می‌کند و شاخص دیگری را تضعیف. باید تعادل را حفظ کنی تا بیمارستان سرپا بماند.",
    about3:
      "بازی وقتی تمام می‌شود که یکی از چهار شاخص به صفر برسد. امتیاز تو برابر است با تعداد تصمیم‌هایی که قبل از آن لحظه گرفته‌ای. هدف این است که تا حد ممکن دوام بیاوری و بهترین رکورد را ثبت کنی.",
    about4:
      "تمام داده‌های بازی فقط روی دستگاه خودت ذخیره می‌شود و به هیچ سروری ارسال نمی‌گردد. می‌توانی هر زمان از بخش تنظیمات، ذخیره بازی را پاک کنی.",
    credit: "طراحی و توسعه توسط armicial",
    copy: "© ۱۴۰۴ · همه حقوق محفوظ است",
    reasons: {
      budget: "نقدینگی تمام شد و بیمارستان ورشکست.",
      clinical: "کیفیت درمان فرو ریخت.",
      compliance: "نقض مقررات باعث تعطیلی شد.",
      satisfaction: "کارکنان و بیماران دیگر همراه نیستند.",
    },
  },
  en: {
    app: "Doktor Reis",
    ready: "Ready to decide?",
    daily: "Daily challenge",
    dailyHint: "One hard call, right now",
    play: "Play",
    resumeTitle: "Jump back in",
    resumeEmpty: "No game in progress",
    resumeBody: "Saved game",
    sections: "Sections",
    start: "New game",
    settings: "Settings",
    about: "About",
    record: "Record",
    home: "Home",
    score: "Score",
    turn: "Turn",
    crisis: "Sudden event",
    over: "The hospital fell",
    again: "Play again",
    menu: "Menu",
    survived: "Turns lasted",
    best: "Best score",
    none: "No record yet",
    sound: "Sound",
    vibrate: "Vibration",
    visual: "Flashing alerts",
    dark: "Night mode",
    lang: "Language",
    clear: "Clear saved game",
    cleared: "Save cleared",
    newRound: "A fresh set of decisions begins",
    aboutTitle: "What is Doktor Reis?",
    about1:
      "In Doktor Reis you are the hospital director. Every decision affects four core indicators: budget, clinical quality, regulations, and the satisfaction of patients and staff.",
    about2:
      "There is no perfect choice. Each option strengthens one indicator and weakens another. Your job is to keep the balance so the hospital survives.",
    about3:
      "The game ends when any indicator reaches zero. Your score equals the number of decisions you made before that. Aim to last as long as possible and set a high record.",
    about4:
      "All game data stays only on your device and is never sent to a server. You can clear your saved data anytime from Settings.",
    credit: "Designed and built by armicial",
    copy: "© 2026 · All rights reserved",
    reasons: {
      budget: "The cash ran out. The hospital is bankrupt.",
      clinical: "Clinical quality collapsed.",
      compliance: "Broken rules forced a shutdown.",
      satisfaction: "Staff and patients walked away.",
    },
  },
} as const;
