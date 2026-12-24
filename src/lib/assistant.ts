// Keyword matching over the content config. No external model and no key.
// The assistant never states a price, duration or promise that is not in the config.
import {
  assistant,
  copy,
  monthlyItems,
  naming,
  packages,
  pricingPage,
  rules,
  services,
  site,
  steps,
} from "@/content/site";

export interface AssistantReply {
  text: string;
  whatsapp: boolean;
}

export function normalize(input: string): string {
  return input
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0640]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/[؟?!.,،:؛"'«»()]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const reply = (text: string, whatsapp = false): AssistantReply => ({ text, whatsapp });

export function servicesCheapestFirst() {
  return [...services].sort((a, b) => a.base - b.base);
}

export function answer(question: string): AssistantReply {
  const q = normalize(question);
  if (!q) return reply(assistant.fallback, true);

  const has = (...words: string[]) => words.some((w) => q.includes(normalize(w)));

  // Religion, politics, country comparisons and abuse are never answered:
  // one polite line, then WhatsApp.
  if (
    has(
      "دين", "اسلام", "مسيح", "يهود", "مسلم", "صلاه", "صوم", "ربنا", "سياسه", "رئيس", "حكومه",
      "بلد", "بلاد", "افضل من", "احسن من", "وحش", "غبي", "اهبل", "خرا", "تافه", "لعن", "سبك",
    )
  ) {
    return reply(assistant.polite, true);
  }

  // Rules and ownership
  if (has("ضمان", "ترتيب")) return reply(rules.noGoogleGuarantee);
  if (has("دومين", "استضافه", "داخل في السعر", "بتشمل", "يشمل", "رسوم")) return reply(rules.notIncluded);
  if (has("تعديل")) return reply(rules.changes);
  if (has("بيتغير", "يتغير", "ثابت")) return reply(rules.fixedPrices);
  if (has("بيملك", "ملكيه", "باسمي", "باسم", "الحسابات")) return reply(copy.ownership);
  if (has("بعد التسليم", "متابعه")) return reply(pricingPage.faq[3].a);

  // Where to begin, by business
  if (has("ابدا منين", "تبدا منين", "نبدا منين")) return startAdvice();

  // Steps
  if (has("طريقه", "خطوات", "ازاي", "مراحل")) {
    return reply(
      [assistant.stepsIntro, ...steps.map((s) => `${s.number}. ${s.title}`)].join("\n"),
    );
  }

  // Duration
  if (has("مده التنفيذ", "مده", "وقت قد ايه", "كام يوم", "كام اسبوع", "كام شهر", "امتي تسلم", "تسليم")) {
    return reply(copy.duration);
  }

  // Email, then the rest of the contact details
  if (has("ايميل", "ايميلك", "ايميلكم", "بريد", "ميل")) {
    return reply(`الإيميل: ${site.email}`, true);
  }
  if (has("رقم", "تواصل", "عنوان", "فين", "مكان", "اكلمك", "اكلمكم")) {
    return reply(`${copy.replyLine}\nالإيميل: ${site.email}\nواتساب: +${site.whatsappNumber}`, true);
  }

  const matchedPackages = packages.filter((p) => p.keywords.some((k) => q.includes(normalize(k))));
  const matchedMonthly = monthlyItems.filter((m) => m.keywords.some((k) => q.includes(normalize(k))));
  const matchedServices = services.filter((s) => s.keywords.some((k) => q.includes(normalize(k))));

  const lines: string[] = [];
  for (const s of matchedServices) lines.push(`${s.name}، ${assistant.aloneLabel}: ${s.price}`);
  if (q.includes(normalize("ربط"))) {
    lines.push(`${naming.paidIntegration} جوه باقة «الشغل الكامل»: ${naming.paidIntegrationPrice}`);
  }
  for (const m of matchedMonthly) lines.push(`${m.name}، شهري: ${m.price}`);
  for (const p of matchedPackages) lines.push(`باقة «${p.name}»، ${assistant.packageLabel}: ${p.price}`);
  // A store exists both as a single service and as a package: name each one.
  if (matchedServices.some((s) => s.id === "store") && !matchedPackages.some((p) => p.id === "store")) {
    const store = packages.find((p) => p.id === "store");
    if (store) lines.push(`باقة «${store.name}»، ${assistant.packageLabel}: ${store.price}`);
  }
  if (lines.length > 0) return reply(lines.join("\n"));

  // Lists
  if (has("باقه", "باقات")) {
    return reply([assistant.packagesIntro, ...packages.map((p) => `${p.name}: ${p.price}`)].join("\n"));
  }
  if (has("شهري", "شهريا", "كل شهر")) {
    return reply([assistant.monthlyIntro, ...monthlyItems.map((m) => `${m.name}: ${m.price}`)].join("\n"));
  }
  if (has("بكام", "سعر", "اسعار", "تكلفه", "خدمات", "خدمه", "عندك", "عندكم", "عندكو", "بتعملوا")) {
    return reply(
      [assistant.servicesIntro, ...servicesCheapestFirst().map((s) => `${s.name}: ${s.price}`)].join("\n"),
    );
  }

  if (assistant.businessKeywords.some((k) => q.includes(normalize(k)))) return startAdvice();

  return reply(assistant.fallback, true);
}

function startAdvice(): AssistantReply {
  return reply(
    [
      assistant.startIntro,
      ...packages.map((p) => `${p.name}، ${assistant.packageLabel}: ${p.price}`),
    ].join("\n"),
    true,
  );
}
