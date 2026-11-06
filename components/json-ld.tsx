import { averageRating, getReviews, getCategoryName, reviewCount, type MenuItem } from "@/lib/data";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // Escape "<" để nội dung không thể đóng thẻ script
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function BakeryJsonLd({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Bakery",
        "@id": `${site.url}/#bakery`,
        name: site.name,
        description: t.meta.description,
        url: `${site.url}${localePath(locale, "/")}`,
        image: `${site.url}${site.ogImage}`,
        telephone: site.phoneIntl,
        email: site.email,
        priceRange: "25.000đ – 380.000đ",
        servesCuisine: t.shop.cuisine,
        foundingDate: String(site.foundingYear),
        address: {
          "@type": "PostalAddress",
          streetAddress: site.address.street,
          addressLocality: site.address.district,
          addressRegion: site.address.city,
          addressCountry: site.address.country,
        },
        geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
        openingHoursSpecification: site.hours.map((h) => ({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: h.days,
          opens: h.opens,
          closes: h.closes,
        })),
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: averageRating.toFixed(1),
          reviewCount,
        },
        review: getReviews(locale).map((r) => ({
          "@type": "Review",
          author: { "@type": "Person", name: r.name },
          reviewRating: { "@type": "Rating", ratingValue: r.stars, bestRating: 5 },
          reviewBody: r.text,
        })),
        hasMenu: `${site.url}${localePath(locale, "/#menu")}`,
      }}
    />
  );
}

export function ProductJsonLd({ item, locale }: { item: MenuItem; locale: Locale }) {
  const t = getDictionary(locale);
  const url = `${site.url}${localePath(locale, `/menu/${item.slug}`)}`;
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: item.name,
          description: item.details,
          image: `${site.url}/images/${item.image}`,
          category: getCategoryName(item.category, locale),
          brand: { "@type": "Brand", name: site.name },
          url,
          offers: {
            "@type": "Offer",
            price: item.price,
            priceCurrency: "VND",
            availability: "https://schema.org/InStock",
            url,
            seller: { "@id": `${site.url}/#bakery` },
          },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: t.common.home, item: `${site.url}${localePath(locale, "/")}` },
            { "@type": "ListItem", position: 2, name: t.nav.menu, item: `${site.url}${localePath(locale, "/#menu")}` },
            { "@type": "ListItem", position: 3, name: item.name, item: url },
          ],
        }}
      />
    </>
  );
}
