import { describe, expect, it } from "vitest";

import * as content from "@/content/site";
import { figures as f, n, packages, services } from "@/content/site";
import { answer, servicesCheapestFirst } from "@/lib/assistant";

const allStrings = (value: unknown, out: string[] = []): string[] => {
  if (typeof value === "string") out.push(value);
  else if (Array.isArray(value)) value.forEach((v) => allStrings(v, out));
  else if (value && typeof value === "object") Object.values(value).forEach((v) => allStrings(v, out));
  return out;
};

describe("price config", () => {
  it("formats figures in Arabic digits", () => {
    expect(n(7500)).toBe("٧,٥٠٠");
    expect(n(750)).toBe("٧٥٠");
  });

  it("keeps the eleven single services with their approved prices", () => {
    const price = Object.fromEntries(services.map((s) => [s.name, s.price]));
    expect(services).toHaveLength(11);
    expect(price["باقة الطالب"]).toBe("٧٥٠ ج.م");
    expect(price["كارت QR"]).toBe("١,٢٠٠ ج.م");
    expect(price["منيو أو كتالوج QR"]).toBe("٢,٥٠٠ ج.م + ٢٥٠ ج.م شهريًا");
    expect(price["ملف جوجل"]).toBe("٣,٠٠٠ ج.م، وإدارته ١,٥٠٠ ج.م شهريًا");
    expect(price["صفحة هبوط"]).toBe("٦,٠٠٠ ج.م");
    expect(price["صفحة حجز"]).toBe("٩,٠٠٠ ج.م + ٢٥٠ ج.م شهريًا");
    expect(price["بوت واتساب"]).toBe("٧,٥٠٠ ج.م + ٢,٥٠٠ ج.م شهريًا");
    expect(price["موقع كامل"]).toBe("من ١٤,٠٠٠ إلى ١٨,٠٠٠ ج.م");
    expect(price["أتمتة وربط"]).toBe("من ٧,٥٠٠ إلى ١٨,٠٠٠ ج.م");
    expect(price["كتالوج بطلب واتساب"]).toBe("من ١٨,٠٠٠ إلى ٣٢,٠٠٠ ج.م");
    expect(price["متجر كامل بدفع وشحن"]).toBe("من ٤٥,٠٠٠ ج.م");
  });

  it("keeps the three packages with their approved prices and saving lines", () => {
    const [start, full, store] = packages;
    expect(start?.price).toBe("٧,٥٠٠ ج.م");
    expect(start?.includes).toBe("صفحة هبوط + منيو أو كتالوج QR + زرار واتساب ولينك مباشر (بدل ٨,٥٠٠)");
    expect(full?.price).toBe("٢٤,٠٠٠ ج.م + ٢,٥٠٠ ج.م شهريًا");
    expect(full?.includes).toBe(
      "موقع كامل + بوت واتساب + لوحة تشوف منها الطلبات + ربط وأتمتة واتساب (بدل ٢٩,٠٠٠، وبيوصل ٣٣,٠٠٠ حسب حجم الموقع)",
    );
    expect(store?.price).toBe("من ٤٩,٠٠٠ ج.م + ٢,٥٠٠ ج.م شهريًا");
    expect(store?.includes).toBe(
      "متجر كامل + البوت + لوحة إدارة + دفع وشحن حسب المتاح للمشروع (بدل ٥٢,٥٠٠)",
    );
  });

  it("keeps the four monthly items with their approved prices", () => {
    expect(content.monthlyItems.map((m) => `${m.name}: ${m.price}`)).toEqual([
      "محتوى: ٦,٠٠٠ ج.م شهريًا",
      "إدارة ملف جوجل: ١,٥٠٠ ج.م شهريًا",
      "إعلانات: ١٥٪ بحد أدنى ٥,٠٠٠ ج.م",
      "صيانة بعد الست شهور: ٦٠٠ ج.م شهريًا",
    ]);
  });

  it("the saving lines equal the sum of each package's priced parts", () => {
    for (const pkg of packages) {
      const low = pkg.parts.reduce((sum, part) => sum + (part.low ?? 0), 0);
      expect(low).toBe(pkg.insteadLow);
    }
    expect(f.siteTo + f.bot + f.automationFrom).toBe(f.packageFullInsteadMax);
  });

  it("never writes «ربط واتساب» on its own or «حسب الاتفاق»", () => {
    const strings = allStrings(content);
    for (const s of strings) {
      expect(s).not.toMatch(/(?<!و)ربط واتساب/);
      expect(s.replace(/ربط وأتمتة واتساب/g, "")).not.toContain("ربط واتساب");
      expect(s).not.toContain("حسب الاتفاق");
      expect(s).not.toContain("الأكثر طلبًا");
    }
  });
});

describe("assistant", () => {
  it("lists the single services cheapest first, one line each", () => {
    const lines = answer("الخدمات بكام؟").text.split("\n");
    expect(lines).toHaveLength(12);
    expect(lines[1]).toBe("باقة الطالب: ٧٥٠ ج.م");
    expect(lines[11]).toBe("متجر كامل بدفع وشحن: من ٤٥,٠٠٠ ج.م");
    const bases = servicesCheapestFirst().map((s) => s.base);
    expect(bases).toEqual([...bases].sort((a, b) => a - b));
    expect(answer("عندك إيه؟").text).toBe(answer("الخدمات بكام؟").text);
  });

  it("names which price is the single service and which is the package", () => {
    const text = answer("المتجر بكام؟").text;
    expect(text).toContain("متجر كامل بدفع وشحن، كخدمة لوحدها: من ٤٥,٠٠٠ ج.م");
    expect(text).toContain("باقة «متجر كامل»، كباقة: من ٤٩,٠٠٠ ج.م + ٢,٥٠٠ ج.م شهريًا");
  });

  it("answers anything outside the config with the exact fallback line", () => {
    const reply = answer("إيه رأيك في الطقس النهارده");
    expect(reply.text).toBe("مش متأكد من ده. كلمنا على واتساب وهنرد عليك.");
    expect(reply.whatsapp).toBe(true);
  });

  it("never says «ربط واتساب» on its own", () => {
    for (const q of ["ربط واتساب بكام", "عايز ربط", "واتساب", "بوت واتساب بكام"]) {
      expect(answer(q).text.replace(/ربط وأتمتة واتساب/g, "")).not.toContain("ربط واتساب");
    }
  });
});
