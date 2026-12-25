// The single source of truth for the site: copy, prices, links and the project list.
// Every page and the assistant read from here. No price or figure is typed anywhere else.

// Build-time paths: on GitHub Pages the site lives under a sub-path, so assets are
// resolved from Vite's BASE_URL instead of a hard-coded leading slash.
const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env ?? {};
const BASE = env.BASE_URL ?? "/";
const SITE_URL = env.VITE_SITE_URL ?? "https://jektier-ai-company.lovable.app";

const AR_DIGITS = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];

/** 7500 -> "٧,٥٠٠" */
export function n(value: number): string {
  return value
    .toLocaleString("en-US")
    .replace(/[0-9]/g, (d) => AR_DIGITS[Number(d)] ?? d);
}

// ---------------------------------------------------------------------------
// Raw figures (owner approved). One number per thing.
// ---------------------------------------------------------------------------
export const figures = {
  student: 750,
  qrCard: 1200,
  qrMenu: 2500,
  qrMenuMonthly: 250,
  googleProfile: 3000,
  googleManagementMonthly: 1500,
  landing: 6000,
  booking: 9000,
  bookingMonthly: 250,
  bot: 7500,
  botMonthly: 2500,
  siteFrom: 14000,
  siteTo: 18000,
  automationFrom: 7500,
  automationTo: 18000,
  catalogFrom: 18000,
  catalogTo: 32000,
  storeFrom: 45000,

  packageStart: 7500,
  packageStartInstead: 8500,
  packageFull: 24000,
  packageFullInstead: 29000,
  packageFullInsteadMax: 33000,
  packageStoreFrom: 49000,
  packageStoreInstead: 52500,

  contentMonthly: 6000,
  adsPercent: 15,
  adsMinimum: 5000,
  maintenanceMonthly: 600,

  followUpMonths: 6,
  replyHours: 24,
  botHoursPerDay: 24,
  sasaTrips: 13,
  copyrightYear: 2026,
} as const;

const f = figures;
const egp = "ج.م";
const monthly = "شهريًا";

const fixed = (a: number) => `${n(a)} ${egp}`;
const fixedPlusMonthly = (a: number, m: number) => `${n(a)} ${egp} + ${n(m)} ${egp} ${monthly}`;
const range = (a: number, b: number) => `من ${n(a)} إلى ${n(b)} ${egp}`;
const from = (a: number) => `من ${n(a)} ${egp}`;
const perMonth = (a: number) => `${n(a)} ${egp} ${monthly}`;

// ---------------------------------------------------------------------------
// Site basics
// ---------------------------------------------------------------------------
export const site = {
  brand: "JEKTIER",
  brandAr: "جكتر",
  baseUrl: SITE_URL,
  ogImage: `${SITE_URL}/og-image.png`,
  logoGear: `${BASE}assets/logo-gear-96.png`,
  logoFull: `${BASE}assets/logo-jektier-720.png`,
  location: "القصير والغردقة — البحر الأحمر",
  workArea: "بنشتغل أونلاين لعملاء في أي مكان في العالم، والمكتب في القصير والغردقة للاجتماعات والعملاء المحليين.",
  // Owner fills these. Empty means the placeholder chip is shown instead.
  whatsappNumber: "201003546212",
  email: "shazlijektier@gmail.com",
  footerLine: `موقع شغّال، وبوت يرد على عملاءك ${n(f.botHoursPerDay)} ساعة.`,
  copyright: `© ${n(f.copyrightYear).replace(",", "")} جكتر · شاذلي جكتر`,
} as const;

// What every Jektier site ships with. These four are the product standard, not
// internal practice, and the Jektier site demonstrates each one itself.
export const productStandards = {
  title: "كل موقع من جكتر بييجي بيه جاهز",
  intro: "الأربعة دول مش إضافات — بيبقوا جزء من الموقع اللي بتستلمه.",
  items: [
    { id: "bot", name: "بوت بلوجو شركتك", text: "زرار البوت ووشّه هو لوجو شركتك في دايرة، بيتحرك مع الزائر وهو بينزل في الصفحة، ومش بيغطي أي زرار." },
    { id: "memory", name: "بوت بيفتكر العميل الراجع", text: "لو العميل رجع وقال اسمه أو رقمه، البوت يفتكر آخر محادثة ويفتح من نفس الموضوع ويسلم عليه باسمه." },
    { id: "sheet", name: "كل طلب على جوجل شيت بتاعك", text: "كل طلب أو استفسار من الفورم بينزل تلقائي في شيت على الدرايف بتاعك، بأعمدة جاهزة للتسويق: الاسم، الرقم، النشاط، الطلب، التاريخ، المصدر." },
    { id: "messenger", name: "واتساب وماسنجر", text: "قناتين تواصل جانب بعض: واتساب وماسنجر، عشان العميل يختار اللي يريحه." },
  ],
} as const;

// New Year offer. The countdown and every discounted price derive from these
// three values, so the site can never show an offer that has already expired.
export const offer = {
  percent: 50,
  endsAt: "2027-01-01T00:00:00+02:00",
  headline: "خصم ٥٠٪ على أي باقة لحد بداية السنة الجديدة",
  short: "عرض رأس السنة",
  endsLabel: "العرض بينتهي مع بداية السنة الجديدة",
  afterLabel: "السعر بعد الخصم",
} as const;

// Social profiles shown in the header and the footer.
// An empty string means "not published yet", and that icon is hidden.
export const social = {
  instagram: "https://www.instagram.com/shazly_jektier/",
  facebook: "https://www.facebook.com/shazly.jektier",
  linkedin: "https://www.linkedin.com/in/shazly-jektier-922400284/",
  messenger: "https://m.me/shazly.jektier",
} as const;

export const placeholders = {
  email: "[[PLACEHOLDER: COMPANY EMAIL]]",
  screenshots: "[[PLACEHOLDER: PROJECT SCREENSHOTS]]",
  founderPhoto: "[[PLACEHOLDER: FOUNDER PHOTO]]",
  notHappy: "[[PLACEHOLDER: WHAT HAPPENS IF THE CLIENT IS NOT HAPPY]]",
  currency: "[[PLACEHOLDER: CURRENCY AND ENGLISH VERSION]]",
} as const;

export const whatsappMessages = {
  general: "أهلًا جكتر، عايز أسأل عن موقع وبوت لنشاطي.",
  notFound: "أهلًا جكتر، مش لاقي اللي بدور عليه في صفحة الخدمات.",
  assistant: "أهلًا جكتر، عندي سؤال عن خدمة أو سعر.",
} as const;

export function whatsappLink(message: string = whatsappMessages.general): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function leadWhatsappMessage(lead: {
  name: string;
  whatsapp: string;
  business: string;
  note?: string;
}): string {
  const lines = [
    "أهلًا جكتر، ده طلبي:",
    `الاسم: ${lead.name}`,
    `رقم واتساب: ${lead.whatsapp}`,
    `نشاطي: ${lead.business}`,
  ];
  if (lead.note) lines.push(`حاجة أحب أضيفها: ${lead.note}`);
  return lines.join("\n");
}

// ---------------------------------------------------------------------------
// Navigation
// ---------------------------------------------------------------------------
export const nav = [
  { to: "/", label: "الرئيسية" },
  { to: "/work", label: "أعمالنا" },
  { to: "/services", label: "الخدمات" },
  { to: "/pricing", label: "الأسعار" },
  { to: "/process", label: "طريقة العمل" },
  { to: "/about", label: "عن جكتر" },
  { to: "/contact", label: "تواصل" },
] as const;

export const ui = {
  whatsappCta: "كلّمنا على واتساب",
  reach: "بنشتغل أونلاين لعملاء في أي مكان في العالم — والمكتب في القصير والغردقة للاجتماعات والعملاء المحليين.",
  pricesCta: "شوف الأسعار",
  workCta: "شوف شغلنا",
  details: "التفاصيل",
  contactCta: "ابعت طلبك",
  startCta: "ابدأ الآن",
  openSite: "افتح الموقع",
  privacy: "سياسة الخصوصية",
  whatsappLabel: "واتساب",
  emailLabel: "الإيميل",
  instagramLabel: "إنستجرام",
  facebookLabel: "فيسبوك",
  linkedinLabel: "Shazly Jektier",
  messengerLabel: "ماسنجر",
  menuOpen: "افتح القائمة",
  menuClose: "اقفل القائمة",
  whyTitle: "ليه جكتر",
  problemTitle: "المشكلة",
  getTitle: "اللي بتاخده",
  priceTitle: "السعر",
  notFoundTitle: "الصفحة مش موجودة",
  notFoundText: "الصفحة اللي بتدور عليها مش موجودة أو اتنقلت.",
  backHome: "ارجع للرئيسية",
  errorTitle: "الصفحة ما فتحتش",
  errorText: "حصلت مشكلة عندنا. جرّب تاني أو ارجع للرئيسية.",
  retry: "جرّب تاني",
} as const;

// ---------------------------------------------------------------------------
// Positioning
// ---------------------------------------------------------------------------
export const positioning = {
  oneSentence:
    "جكتر بتبني لك موقع وبوت ذكي يرد على عملاءك ويستقبل طلباتهم، بسعر معلن قبل ما تدفع، والحسابات باسمك.",
  audience:
    "صاحب نشاط بيستقبل طلبات على واتساب وفيسبوك وبيرد بإيده. تورز ومراكز غوص ومطاعم ومحلات وتجار جملة. الأول في القصير والغردقة والبحر الأحمر، وبعدها أي حد في مصر أو برة بيشتغل أونلاين.",
} as const;

// ---------------------------------------------------------------------------
// Projects (the only three that may appear)
// ---------------------------------------------------------------------------
export const projects = [
  {
    id: "shaggy",
    name: "شاجي تورز",
    line: "شركة رحلات في مرسى علم، الرحلات وأسعارها على الموقع، بـ٨ لغات.",
    url: "https://shaggytours.lovable.app",
    host: "shaggytours.lovable.app",
    image: `${BASE}assets/works/shaggytours.webp`,
  },
  {
    id: "sasa",
    name: "ساسا تورز",
    line: `شركة رحلات في مرسى علم، ${n(f.sasaTrips)} رحلة بأسعارها وتوصيل من الفندق.`,
    url: "https://sasatours.shazli-manfaa.workers.dev",
    host: "sasatours.shazli-manfaa.workers.dev",
    image: `${BASE}assets/works/sasatours.webp`,
  },
  {
    id: "limo",
    name: "ليمّو تورز",
    line: "رحلات بحرية وسنوركلينج وسفاري صحراء ويوم شاطئ في مرسى علم، بأسعار منشورة.",
    url: "https://limotours.vercel.app",
    host: "limotours.vercel.app",
    image: `${BASE}assets/works/limotours.webp`,
  },
  {
    id: "cicco",
    name: "Cioco Aswan",
    line: "رحلات بحرية ودلافين وسفاري صحراء ورحلات للأقصر وأسوان من مرسى علم، بأسعار مكتوبة وحجز واتساب.",
    url: "https://cicco-aswan.pages.dev",
    host: "cicco-aswan.pages.dev",
    image: `${BASE}assets/works/cicco-aswan.webp`,
  },
] as const;

export const workPage = {
  closing: "كل حاجة هنا شغلي أنا. افتحها وجرّبها قبل ما تكلّمني.",
} as const;

// ---------------------------------------------------------------------------
// Single services (eleven). `base` is only used to sort cheapest first.
// ---------------------------------------------------------------------------
export type ServiceId =
  | "student"
  | "qrCard"
  | "qrMenu"
  | "googleProfile"
  | "landing"
  | "booking"
  | "bot"
  | "site"
  | "automation"
  | "catalog"
  | "store";

export interface SingleService {
  id: ServiceId;
  name: string;
  price: string;
  base: number;
  keywords: string[];
}

export const services: SingleService[] = [
  { id: "student", name: "باقة الطالب", price: fixed(f.student), base: f.student, keywords: ["طالب", "الطالب", "طلبه"] },
  { id: "qrCard", name: "كارت QR", price: fixed(f.qrCard), base: f.qrCard, keywords: ["كارت"] },
  {
    id: "qrMenu",
    name: "منيو أو كتالوج QR",
    price: fixedPlusMonthly(f.qrMenu, f.qrMenuMonthly),
    base: f.qrMenu,
    keywords: ["منيو", "كتالوج"],
  },
  {
    id: "googleProfile",
    name: "ملف جوجل",
    price: `${fixed(f.googleProfile)}، وإدارته ${perMonth(f.googleManagementMonthly)}`,
    base: f.googleProfile,
    keywords: ["ملف جوجل", "جوجل ماب", "خرايط", "خرائط", "google"],
  },
  { id: "landing", name: "صفحة هبوط", price: fixed(f.landing), base: f.landing, keywords: ["هبوط", "لاندنج", "صفحه واحده"] },
  {
    id: "booking",
    name: "صفحة حجز",
    price: fixedPlusMonthly(f.booking, f.bookingMonthly),
    base: f.booking,
    keywords: ["حجز", "حجوزات"],
  },
  {
    id: "bot",
    name: "بوت واتساب",
    price: fixedPlusMonthly(f.bot, f.botMonthly),
    base: f.bot,
    keywords: ["بوت", "شات", "مساعد", "يرد"],
  },
  { id: "site", name: "موقع كامل", price: range(f.siteFrom, f.siteTo), base: f.siteFrom, keywords: ["موقع", "ويب سايت", "ويبسايت"] },
  {
    id: "automation",
    name: "أتمتة وربط",
    price: range(f.automationFrom, f.automationTo),
    base: f.automationFrom,
    keywords: ["اتمته", "ربط", "شيت", "اوتوميشن"],
  },
  {
    id: "catalog",
    name: "كتالوج بطلب واتساب",
    price: range(f.catalogFrom, f.catalogTo),
    base: f.catalogFrom,
    keywords: ["كتالوج بطلب", "كتالوج واتساب", "كتالوج"],
  },
  { id: "store", name: "متجر كامل بدفع وشحن", price: from(f.storeFrom), base: f.storeFrom, keywords: ["متجر", "ستور", "دفع وشحن"] },
];

const service = (id: ServiceId): SingleService => {
  const found = services.find((s) => s.id === id);
  if (!found) throw new Error(`Unknown service ${id}`);
  return found;
};

/** «ابدأ بحاجة صغيرة»: name and price only. */
export const smallStart = {
  title: "ابدأ بحاجة صغيرة",
  items: [
    { name: service("student").name, price: service("student").price },
    { name: service("qrCard").name, price: service("qrCard").price },
    { name: service("qrMenu").name, price: service("qrMenu").price },
    { name: service("googleProfile").name, price: fixed(f.googleProfile) },
    { name: service("landing").name, price: service("landing").price },
  ],
  closing: "مش لاقي اللي بتدور عليه؟ ابعتلي وهقولك بصراحة إذا كان ده شغلنا ولا لأ.",
} as const;

// ---------------------------------------------------------------------------
// Service families (three)
// ---------------------------------------------------------------------------
export const families = [
  {
    id: "site",
    icon: "site",
    name: "صفحة هبوط أو موقع كامل",
    english: "أنظمة رقمية",
    problem: "عميلك بيسأل عن الأسعار والمواعيد على واتساب، ومفيش صفحة تبعتهاله.",
    get: "صفحة هبوط أو موقع كامل أو متجر أو نظام حجز. سريع، على الموبايل، وبيستقبل الطلبات فعلًا.",
    price: `صفحة هبوط من ${fixed(f.landing)} · الموقع الكامل من ${n(f.siteFrom)} ${egp}`,
  },
  {
    id: "bot",
    icon: "bot",
    name: "بوت ومساعد ذكي",
    english: "حلول ذكية",
    problem: "نفس الأسئلة بتتكرر كل يوم، وإنت بترد بإيدك، وبعد نص الليل محدش بيرد.",
    get: "بوت بيرد من معلوماتك المعتمدة، بالعربي، وبيحوّل الحالة المهمة لك.",
    price: `من ${fixedPlusMonthly(f.bot, f.botMonthly)}`,
  },
  {
    id: "automation",
    icon: "automation",
    name: "أتمتة وربط",
    english: "أنظمة أتمتة",
    problem: "الطلبات بتتنقل بإيدك بين واتساب والشيت والإيميل، وبتتوه.",
    get: "الفورم والواتساب والشيت والإيميل بيتكلموا مع بعض بدل النقل اليدوي.",
    price: from(f.automationFrom),
  },
] as const;

// ---------------------------------------------------------------------------
// Packages (three). The middle one is the default choice, with no badge.
// ---------------------------------------------------------------------------
export const naming = {
  freeButton: "زرار واتساب",
  paidIntegration: "ربط وأتمتة واتساب",
  paidIntegrationPrice: fixed(f.automationFrom),
} as const;

export interface PackagePart {
  label: string;
  /** Lowest single-service price of the part; null when it is not sold on its own. */
  low: number | null;
  high: number | null;
  note?: string;
}

export interface Package {
  id: "start" | "full" | "store";
  name: string;
  price: string;
  priceLow: number;
  includes: string;
  forWhom?: string;
  isDefault: boolean;
  keywords: string[];
  parts: PackagePart[];
  insteadLow: number;
  insteadHigh: number;
}

export const packages: Package[] = [
  {
    id: "start",
    name: "ابدأ",
    price: fixed(f.packageStart),
    priceLow: f.packageStart,
    includes: `صفحة هبوط + منيو أو كتالوج QR + زرار واتساب ولينك مباشر`,
    forWhom: "اللي عايز يبقى موجود على النت الأسبوع الجاي بأقل مبلغ",
    isDefault: false,
    keywords: ["باقه ابدا", "باقة ابدا", "ابدا"],
    parts: [
      { label: "صفحة هبوط", low: f.landing, high: f.landing },
      { label: "منيو أو كتالوج QR", low: f.qrMenu, high: f.qrMenu, note: `+ ${n(f.qrMenuMonthly)} شهريًا لوحدها` },
      { label: "زرار واتساب ولينك مباشر", low: 0, high: 0, note: "free" },
    ],
    insteadLow: f.packageStartInstead,
    insteadHigh: f.packageStartInstead,
  },
  {
    id: "full",
    name: "الشغل الكامل",
    price: fixedPlusMonthly(f.packageFull, f.botMonthly),
    priceLow: f.packageFull,
    includes: `موقع كامل + بوت واتساب + لوحة تشوف منها الطلبات + ربط وأتمتة واتساب`,
    isDefault: true,
    keywords: ["الشغل الكامل", "شغل كامل"],
    parts: [
      { label: "موقع كامل", low: f.siteFrom, high: f.siteTo },
      { label: "بوت واتساب", low: f.bot, high: f.bot },
      { label: "لوحة تشوف منها الطلبات", low: null, high: null },
      { label: "ربط وأتمتة واتساب", low: f.automationFrom, high: f.automationFrom },
    ],
    insteadLow: f.packageFullInstead,
    insteadHigh: f.packageFullInsteadMax,
  },
  {
    id: "store",
    name: "متجر كامل بذاكرة دائمة على جوجل شيت",
    price: `من ${fixedPlusMonthly(f.packageStoreFrom, f.botMonthly)}`,
    priceLow: f.packageStoreFrom,
    includes: `متجر كامل + البوت + لوحة إدارة + دفع وشحن حسب المتاح للمشروع + ذاكرة دائمة على جوجل شيت بتتحدث لوحدها، فسجل الطلبات والأصناف والحركة بيفضل محفوظ ومتزامن`,
    forWhom: "لمين: اللي محتاج متجر بيدخل عليه البوت ولوحة إدارة.",
    isDefault: false,
    keywords: ["باقه متجر", "باقة متجر"],
    parts: [
      { label: "متجر كامل بدفع وشحن", low: f.storeFrom, high: null },
      { label: "بوت واتساب", low: f.bot, high: f.bot },
      { label: "لوحة إدارة", low: null, high: null },
    ],
    insteadLow: f.packageStoreInstead,
    insteadHigh: f.packageStoreInstead,
  },
];

// ---------------------------------------------------------------------------
// Monthly items (four)
// ---------------------------------------------------------------------------
export const monthlyItems = [
  { id: "content", name: "محتوى", price: perMonth(f.contentMonthly), keywords: ["محتوي", "بوستات"] },
  {
    id: "googleManagement",
    name: "إدارة ملف جوجل",
    price: perMonth(f.googleManagementMonthly),
    keywords: ["اداره ملف جوجل", "اداره جوجل"],
  },
  {
    id: "ads",
    name: "إعلانات",
    price: `${n(f.adsPercent)}٪ بحد أدنى ${fixed(f.adsMinimum)}`,
    keywords: ["اعلان", "اعلانات", "ممول"],
  },
  {
    id: "maintenance",
    name: "صيانة بعد الست شهور",
    price: perMonth(f.maintenanceMonthly),
    keywords: ["صيانه"],
  },
] as const;

// ---------------------------------------------------------------------------
// Rules shown next to the prices (four)
// ---------------------------------------------------------------------------
export const rules = {
  notIncluded:
    "ميزانية الإعلانات، واشتراكات الأدوات، والدومين والاستضافة، وأي رسوم من جهة خارجية، كل دي مش داخلة في السعر.",
  noGoogleGuarantee: "إحنا مش بنضمن ترتيب الموقع في Google، ومفيش وعد بموافقة أو تحقّق من Google.",
  changes: "أي تعديل بعد ما توافق على النطاق بيتحسب لوحده.",
  fixedPrices: "الأسعار معلنة وثابتة، ومفيش سعر بيتغيّر بعد ما تدفع.",
} as const;

export const rulesList = [rules.notIncluded, rules.noGoogleGuarantee, rules.changes, rules.fixedPrices];

// ---------------------------------------------------------------------------
// Process (four steps)
// ---------------------------------------------------------------------------
const followUp = `${n(f.followUpMonths)} شهور`;
const replyTime = `${n(f.replyHours)} ساعة`;

export const copy = {
  duration: "بنبعت لك عرض مكتوب في ٢٤ ساعة، والمدة نفسها بتتحدد في العرض حسب حجم الشغل.",
  replyLine: `هرد عليك بعرض مكتوب في ${replyTime}.`,
  closing: `ابعتلي اسم نشاطك ولينك صفحتك، وأرد عليك بعرض مكتوب في ${replyTime}.`,
  formSuccess: `وصلني. هرد عليك بعرض مكتوب في ${replyTime}.`,
  formFailure: "طلبك ما اتحفظش. بياناتك لسه مكتوبة قدامك، ابعتها لنا على واتساب.",
  ownership: "الدومين والاستضافة والبوت وقاعدة البيانات كلها على حسابك، ومفيش حاجة مربوطة بيا.",
} as const;

export const steps = [
  { number: n(1), title: "تحكي لي شغلك والمشكلة", line: "ابعتلي اسم نشاطك ولينك صفحتك." },
  { number: n(2), title: "أعمل لك عرض بنطاق وسعر مكتوب", line: copy.replyLine },
  {
    number: n(3),
    title: "تشوف نموذج شغال وتوافق",
    line: "بنعمل نموذج شغال تفتحه من موبايلك وتجرّبه، وبعدها تدفع.",
  },
  { number: n(4), title: `التسليم على حسابك + متابعة ${followUp}`, line: "مش بنسلّم وبنختفي." },
] as const;

export const processPage = {
  notHappyTitle: "لو مش عاجبك",
  ownershipTitle: "مين بيملك إيه",
  ownership: copy.ownership,
} as const;

// ---------------------------------------------------------------------------
// Home
// ---------------------------------------------------------------------------
export const brand = {
  englishLine: "حلول رقمية للشركات الصغيرة",
  arabicLine: "حلول ذكية لأعمالك، وأنظمة تعمل بكفاءة.",
} as const;

export const home = {
  headline: `موقع شغّال، وبوت يرد على عملاءك ${n(f.botHoursPerDay)} ساعة`,
  sub: "بنبني للشركات الصغيرة موقع وبوت ذكي على مقاس شغلها، بسعر مكتوب قبل ما تدفع، والحسابات والبيانات باسمك.",
  trust: ["سعر معلن", "تجربة قبل السداد", "ملكية كاملة", `${followUp} متابعة`],
  problem: [
    "كل يوم عميل بيسأل نفس السؤال على واتساب: عندكوا إيه؟ بكام؟ فاتحين لحد امتى؟ وإنت بترد بإيدك، وبتخسر اللي بيسأل بعد نص الليل.",
    "الموقع والبوت بياخدوا الشغل المتكرر ده عنك، وإنت بتشوف الطلبات في مكان واحد.",
  ],
  why: [
    {
      icon: "eye",
      title: "بتشوف الشغل قبل ما تدفع.",
      text: "بنعمل نموذج شغال تفتحه من موبايلك وتجرّبه، وبعدها تدفع.",
    },
    {
      icon: "key",
      title: "الحسابات باسمك.",
      text: "الدومين والاستضافة والبوت وقاعدة البيانات كلها على حسابك، ومفيش حاجة مربوطة بيا.",
    },
    { icon: "clock", title: `${followUp} متابعة بعد التسليم.`, text: "مش بنسلّم وبنختفي." },
  ],
  founder:
    "أنا شاذلي جكتر، مؤسس جكتر، من القصير والغردقة. ببني مواقع وبوتات للشركات الصغيرة، وكل حاجة في صفحة الأعمال دي شغلي أنا.",
} as const;

// ---------------------------------------------------------------------------
// About
// ---------------------------------------------------------------------------
export const about = {
  notTitle: "اللي جكتر مش بيعمله",
  not: [
    "مش وكالة سوشيال ميديا، ومش بتبيع منشورات وإدارة صفحات.",
    "مش مكتب ظهور على Google. ده خدمة واحدة، مش هوية الشركة.",
    "مش وكالة براندنج ولا شغل شعارات.",
    "مش شركة برمجة بتبيع ساعات. بتبيع نتيجة شغالة.",
    "مش منصة اشتراك، ومش بتشترط تفضل مربوط بيها. البيانات والحسابات ملك العميل.",
  ],
} as const;

// ---------------------------------------------------------------------------
// Pricing page
// ---------------------------------------------------------------------------
export const pricingPage = {
  singleTitle: "لو عايز حاجة واحدة بس",
  monthlyTitle: "شهري",
  faqTitle: "أسئلة عن الأسعار",
  faq: [
    {
      q: "مين بيملك الحسابات بعد التسليم؟",
      a: "إنت. الدومين والاستضافة والبوت وقاعدة البيانات كلها على حسابك.",
    },
    { q: "فيه ضمان ترتيب في جوجل؟", a: `لأ. ${rules.noGoogleGuarantee}` },
    { q: "الأسعار بتشمل الدومين والاستضافة؟", a: `لأ. ${rules.notIncluded}` },
    {
      q: "وبعد التسليم؟",
      a: `${followUp} متابعة، وبعدها صيانة شهرية بـ ${fixed(f.maintenanceMonthly)} لو عايزها.`,
    },
  ],
} as const;

// ---------------------------------------------------------------------------
// Contact form
// ---------------------------------------------------------------------------
export const form = {
  name: "الاسم",
  whatsapp: "رقم واتساب",
  business: "نشاطك",
  note: "حاجة تحب تضيفها",
  submit: "ابعت الطلب",
  sending: "بيتبعت...",
  sendOnWhatsapp: "ابعت نفس البيانات على واتساب",
  staticSent: "طلبك اتجهّز على واتساب. ابعته من هناك وهرد عليك بعرض مكتوب في ٢٤ ساعة.",
  errors: {
    name: "اكتب اسمك.",
    whatsapp: "اكتب رقم واتساب صحيح، أرقام وعلامة + بس.",
    business: "اكتب نشاطك.",
  },
} as const;

// ---------------------------------------------------------------------------
// Privacy
// ---------------------------------------------------------------------------
export const privacy = {
  title: "سياسة الخصوصية",
  paragraphs: [
    "الفورم اللي في الموقع بيحفظ تلات حاجات بس: اسمك، ورقم واتساب بتاعك، واسم نشاطك. ولو كتبت حاجة في خانة «حاجة تحب تضيفها» بتتحفظ مع طلبك.",
    "البيانات دي ليها غرض واحد: إننا نرد على طلبك. مش بتتستخدم في أي حاجة تانية.",
    "المساعد اللي في الموقع بيرد من محتوى الموقع نفسه. اللي بتكتبه أو بتقوله له بيفضل في المتصفح بتاعك ومش بيتبعت لأي حتة.",
  ],
} as const;

// ---------------------------------------------------------------------------
// Assistant
// ---------------------------------------------------------------------------
export const assistant = {
  button: "اسأل عن خدمة أو سعر",
  greeting: "أهلًا بك في جكتر. اسألني عن أي خدمة أو سعر، أو قوللي نوع نشاطك وأنا أقولك تبدأ منين.",
  fallback: "مش متأكد من الإجابة دي. لو تحب، كلّمنا على واتساب وهنرد عليك بنفسنا.",
  polite: "مش هقدر أرد على السؤال ده. تحب أساعدك في حاجة تخص شغلك؟ أو كلّمنا على واتساب وهنرد عليك.",
  inputPlaceholder: "اكتب سؤالك",
  send: "ابعت",
  listen: "اسمع الرد",
  mic: "اتكلم",
  close: "اقفل",
  title: "مساعد جكتر",
  servicesIntro: "دي أسعار الخدمات لوحدها، من الأرخص للأغلى:",
  packagesIntro: "ودي أسعار الباقات:",
  monthlyIntro: "ودي الأسعار الشهرية:",
  stepsIntro: "ودي طريقة العمل:",
  aloneLabel: "كخدمة لوحدها",
  packageLabel: "كباقة",
  startIntro: "حسب نشاطك، دي الباقات اللي تناسبك:",
  businessKeywords: [
    "مطعم",
    "كافيه",
    "تورز",
    "رحلات",
    "غوص",
    "محل",
    "جمله",
    "تاجر",
    "فندق",
    "عياده",
    "نشاطي",
    "عندي",
    "ابدا منين",
    "تبدا منين",
  ],
} as const;

// ---------------------------------------------------------------------------
// SEO
// ---------------------------------------------------------------------------
export const seo = {
  home: {
    title: "جكتر | مواقع وبوتات ذكية للشركات الصغيرة في مصر",
    description:
      "جكتر بتبني موقع وبوت ذكي يرد على عملاءك ويستقبل طلباتهم، بسعر معلن قبل ما تدفع، والحسابات باسمك. بنشتغل أونلاين لأي مكان في العالم، والمكتب في القصير والغردقة للاجتماعات والعملاء المحليين.",
  },
  work: {
    title: "الأعمال | جكتر",
    description: "أربع مواقع شغالة من شغل جكتر: شاجي تورز، ساسا تورز، ليمّو تورز، وCioco Aswan. افتحها وجرّبها بنفسك.",
  },
  services: {
    title: "الخدمات | جكتر",
    description: "موقع أو واجهة، بوت ومساعد ذكي، وأتمتة وربط. كل خدمة بمشكلتها واللي بتاخده وسعرها المعلن.",
  },
  pricing: {
    title: "الأسعار | جكتر",
    description: "أسعار جكتر المعلنة: تلات باقات، وكل خدمة لوحدها، والأسعار الشهرية، بالجنيه المصري.",
  },
  process: {
    title: "طريقة العمل | جكتر",
    description: "أربع خطوات من أول ما تحكي شغلك لحد التسليم على حسابك والمتابعة بعده.",
  },
  about: {
    title: "عن جكتر | استوديو مواقع وبوتات — القصير والغردقة",
    description: "جكتر استوديو صغير في القصير والغردقة أسسه شاذلي، بيبني مواقع وبوتات للشركات الصغيرة، والشغل أونلاين لعملاء في أي مكان في العالم.",
  },
  contact: {
    title: "تواصل | جكتر",
    description: "ابعت اسم نشاطك ولينك صفحتك، وهيوصلك عرض مكتوب. فورم وواتساب، والشغل أونلاين لأي مكان في العالم — والمكتب في القصير والغردقة.",
  },
  privacy: {
    title: "سياسة الخصوصية | جكتر",
    description: "الفورم بيحفظ اسمك ورقم واتساب واسم نشاطك لغرض واحد بس: الرد على طلبك.",
  },
} as const;

export function pageHead(key: keyof typeof seo, path: string) {
  const { title, description } = seo[key];
  // Cloudflare Pages serves each route from its trailing-slash URL (/pricing/ -> 200,
  // /pricing -> 308). The canonical must be the final URL, so normalise it here.
  const url = `${site.baseUrl}${path === "/" ? "/" : `${path.replace(/\/$/, "")}/`}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:image", content: site.ogImage },
      { property: "og:locale", content: "ar_EG" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: site.ogImage },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

export const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.brand,
  alternateName: "Shazly Jektier",
  founder: { "@type": "Person", name: "شاذلي جكتر", alternateName: "Shazly Jektier" },
  description: seo.home.description,
  url: site.baseUrl,
  image: site.ogImage,
  logo: `${site.baseUrl}/assets/logo-jektier.png`,
  telephone: `+${site.whatsappNumber}`,
  areaServed: [
    { "@type": "City", name: "Hurghada" },
    { "@type": "AdministrativeArea", name: "Red Sea" },
    { "@type": "Country", name: "Egypt" },
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Hurghada",
    addressRegion: "Red Sea",
    addressCountry: "EG",
  },
  sameAs: projects.map((p) => p.url),
};

// ---------------------------------------------------------------------------
// Admin (not linked from the site)
// ---------------------------------------------------------------------------
export const admin = {
  title: "لوحة الطلبات",
  passwordLabel: "كلمة السر",
  login: "ادخل",
  wrongPassword: "كلمة السر غلط.",
  notConfigured: "كلمة السر لسه ما اتحطتش في إعدادات المشروع.",
  logout: "خروج",
  today: "طلبات النهارده",
  week: "طلبات الأسبوع ده",
  unreplied: "لسه ما اتردش عليها",
  from: "من تاريخ",
  to: "لحد تاريخ",
  status: "حالة الرد",
  all: "الكل",
  replied: "تم الرد",
  notReplied: "ما اتردش",
  clear: "امسح الفلاتر",
  export: "تنزيل CSV",
  empty: "مفيش طلبات بالفلاتر دي.",
  loading: "بيحمّل...",
  loadError: "الطلبات ما اتحمّلتش. جرّب تاني.",
  whatsapp: "واتساب",
  showing: "ظاهر",
  of: "من",
  columns: {
    name: "الاسم",
    whatsapp: "واتساب",
    business: "النشاط",
    note: "ملاحظة",
    source_page: "الصفحة",
    created_at: "وقت الطلب",
    status: "الحالة",
    replied_at: "وقت الرد",
  },
} as const;
