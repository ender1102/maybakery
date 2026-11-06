// Cấu hình đa ngôn ngữ: tiếng Việt ở "/", tiếng Anh ở "/en"

export const locales = ["vi", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "vi";

export const localeNames: Record<Locale, string> = { vi: "Tiếng Việt", en: "English" };
export const ogLocales: Record<Locale, string> = { vi: "vi_VN", en: "en_US" };

export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Đường dẫn theo ngôn ngữ. Ví dụ: ("en", "/menu/tiramisu") → "/en/menu/tiramisu"; ("vi", "/#menu") → "/#menu" */
export function localePath(locale: Locale, path = "/") {
  if (locale === defaultLocale) return path;
  if (path === "/") return `/${locale}`;
  if (path.startsWith("/#")) return `/${locale}${path.slice(1)}`;
  return `/${locale}${path}`;
}

/** Thẻ hreflang cho metadata của một trang */
export function languageAlternates(path = "/") {
  return {
    vi: localePath("vi", path),
    en: localePath("en", path),
    "x-default": localePath("vi", path),
  };
}

/** Thay {key} trong chuỗi bằng giá trị tương ứng */
export function fmt(template: string, vars: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? `{${k}}`));
}
