import type { MetadataRoute } from "next";
import { menuSlugs, getMenu } from "@/lib/data";
import { localePath, locales } from "@/lib/i18n";
import { site } from "@/lib/site";

// Mỗi trang có bản tiếng Việt và tiếng Anh; khai báo hreflang để Google hiểu hai bản là một
function entry(path: string, image: string, priority: number, changeFrequency: "weekly" | "monthly", lastModified: Date) {
  const languages = Object.fromEntries(locales.map((l) => [l, `${site.url}${localePath(l, path)}`]));
  return locales.map((l) => ({
    url: `${site.url}${localePath(l, path)}`,
    lastModified,
    changeFrequency,
    priority,
    images: [`${site.url}${image}`],
    alternates: { languages },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const menu = getMenu("vi");
  return [
    ...entry("/", site.ogImage, 1, "weekly", now),
    ...menuSlugs.flatMap((slug) => {
      const item = menu.find((m) => m.slug === slug)!;
      return entry(`/menu/${slug}`, `/images/${item.image}`, 0.8, "monthly", now);
    }),
  ];
}
