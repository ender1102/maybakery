import { Card } from "@/components/ui/card";
import { getReviews } from "@/lib/data";
import { fmt, getDictionary, type Locale } from "@/lib/i18n";

export function Reviews({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).reviews;
  return (
    <section id="danh-gia" aria-labelledby="reviews-heading" className="bg-accent py-18 md:py-24 dark:bg-background">
      <div className="container-page">
        <div data-reveal className="mb-10 text-center">
          <p className="eyebrow mb-2.5">{t.eyebrow}</p>
          <h2 id="reviews-heading" className="text-[clamp(1.9rem,4vw,2.6rem)]">{t.title}</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {getReviews(locale).map((r) => (
            <Card key={r.name} data-reveal className="p-7">
              <figure className="flex h-full flex-col gap-3.5">
                <div className="tracking-[3px] text-caramel" role="img" aria-label={fmt(t.starsLabel, { n: r.stars })}>
                  {"★".repeat(r.stars)}
                  {"☆".repeat(5 - r.stars)}
                </div>
                <blockquote className="flex-1 text-[1.02rem]">“{r.text}”</blockquote>
                <figcaption className="flex flex-col">
                  <strong>{r.name}</strong>
                  <span className="text-sm text-muted-foreground">{r.role}</span>
                </figcaption>
              </figure>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
