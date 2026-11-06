import Link from "next/link";
import { getCategories } from "@/lib/data";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <footer className="bg-[linear-gradient(180deg,#1f3553_0%,#142339_100%)] py-12 text-cream-2 dark:bg-[linear-gradient(180deg,#0f1c33_0%,#0a1324_100%)]">
      <div className="container-page grid gap-8 sm:grid-cols-3">
        <div>
          <p className="font-heading text-2xl font-bold">
            Tiệm Bánh <span className="italic text-[#9ccbef]">Mây</span>
          </p>
          <p className="mt-2 text-sm opacity-80">{t.meta.tagline}.</p>
        </div>
        <nav aria-label={t.footer.categoriesLabel}>
          <p className="mb-2 font-semibold">{t.footer.menu}</p>
          <ul className="space-y-1 text-sm opacity-85">
            {getCategories(locale).map((c) => (
              <li key={c.id}>
                <Link href={localePath(locale, "/#menu")} className="transition-colors hover:text-[#e6a96f] hover:underline">{c.name}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="text-sm opacity-85">
          <p className="mb-2 font-semibold opacity-100">{t.footer.contact}</p>
          <p>{t.shop.address}</p>
          <p>
            <a href={site.phoneHref} className="transition-colors hover:text-[#e6a96f] hover:underline">{site.phone}</a>
          </p>
        </div>
      </div>
      <div className="container-page mt-10 border-t border-white/10 pt-6 text-sm opacity-70">
        © {new Date().getFullYear()} {t.footer.copyright}
      </div>
    </footer>
  );
}
