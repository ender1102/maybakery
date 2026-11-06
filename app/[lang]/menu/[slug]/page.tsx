import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Clock, Phone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { MenuCard } from "@/components/menu-card";
import { ProductJsonLd } from "@/components/json-ld";
import { getCategoryName, getItem, getMenu, menuSlugs } from "@/lib/data";
import { fmt, getDictionary, hasLocale, languageAlternates, localePath, locales, ogLocales } from "@/lib/i18n";
import { site } from "@/lib/site";
import { formatPrice } from "@/lib/utils";

type Props = { params: Promise<{ lang: string; slug: string }> };

// Sinh sẵn trang cho từng món ở cả hai ngôn ngữ; slug lạ sẽ trả về 404
export function generateStaticParams() {
  return locales.flatMap((lang) => menuSlugs.map((slug) => ({ lang, slug })));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};
  const item = getItem(slug, lang);
  if (!item) return {};
  const t = getDictionary(lang);
  const title = `${item.name} — ${formatPrice(item.price, lang)}`;
  const description = fmt(t.meta.productDescription, {
    desc: item.desc,
    category: getCategoryName(item.category, lang).toLowerCase(),
    site: site.name,
    district: t.shop.district,
  });
  const path = `/menu/${item.slug}`;
  const url = localePath(lang, path);
  const image = `/images/${item.image}`;
  return {
    title,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: "website",
      locale: ogLocales[lang],
      url,
      title: `${item.name} | ${site.name}`,
      description,
      images: [{ url: image, width: 1024, height: 1024, alt: item.name }],
    },
    twitter: { card: "summary_large_image", title: `${item.name} | ${site.name}`, description, images: [image] },
  };
}

export default async function MenuItemPage({ params }: Props) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const item = getItem(slug, lang);
  if (!item) notFound();
  const t = getDictionary(lang);
  const menu = getMenu(lang);

  const related = menu.filter((m) => m.category === item.category && m.slug !== item.slug);
  const more = related.length >= 3 ? related : [...related, ...menu.filter((m) => m.category !== item.category && m.slug !== item.slug)];
  const suggestions = more.slice(0, 3);

  return (
    <>
      <ProductJsonLd item={item} locale={lang} />
      <div className="container-page pt-[100px] pb-18">
        <nav aria-label={t.product.breadcrumb} className="mb-6 text-sm text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li><Link href={localePath(lang, "/")} className="hover:text-foreground hover:underline">{t.common.home}</Link></li>
            <li aria-hidden><ChevronRight className="size-3.5" /></li>
            <li><Link href={localePath(lang, "/#menu")} className="hover:text-foreground hover:underline">{t.nav.menu}</Link></li>
            <li aria-hidden><ChevronRight className="size-3.5" /></li>
            <li aria-current="page" className="text-foreground">{item.name}</li>
          </ol>
        </nav>

        <article className="grid items-start gap-9 md:grid-cols-2 md:gap-14">
          <div className="relative aspect-square overflow-hidden rounded-[18px] shadow-[0_10px_30px_rgba(59,42,32,0.08)]">
            <Image src={`/images/${item.image}`} alt={item.name} fill priority sizes="(max-width: 768px) 92vw, 540px" className="object-cover" />
          </div>
          <div className="flex flex-col gap-4">
            <Badge className="self-start">{getCategoryName(item.category, lang)}</Badge>
            <h1 className="text-[clamp(2.2rem,5vw,3.2rem)]">{item.name}</h1>
            <p className="font-heading text-3xl font-semibold text-brand">{formatPrice(item.price, lang)}</p>
            <p className="text-lg">{item.desc}</p>
            <p className="text-muted-foreground">{item.details}</p>
            <div className="mt-2 flex flex-wrap gap-3">
              <AddToCartButton slug={item.slug} name={item.name} size="lg" openCart />
              <Button asChild size="lg" variant="dark">
                <Link href={localePath(lang, "/#dat-banh")}>{t.product.goToOrder}</Link>
              </Button>
            </div>
            <ul className="mt-4 space-y-2 rounded-xl bg-secondary p-4 text-sm">
              <li className="flex items-center gap-2"><Clock className="size-4 text-caramel" aria-hidden /> {t.product.preorder}</li>
              <li className="flex items-center gap-2"><Phone className="size-4 text-caramel" aria-hidden /> {t.product.realOrder} <a href={site.phoneHref} className="font-semibold underline">{site.phone}</a></li>
            </ul>
          </div>
        </article>

        <section aria-labelledby="goi-y-heading" className="mt-20">
          <h2 id="goi-y-heading" className="mb-8 text-[clamp(1.7rem,3.5vw,2.2rem)]">{t.product.related}</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {suggestions.map((m) => (
              <MenuCard key={m.slug} item={m} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
