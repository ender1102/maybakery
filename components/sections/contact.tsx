import { getDictionary, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

export function Contact({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const t = d.contact;
  return (
    <section id="lien-he" aria-labelledby="contact-heading" className="py-18 md:py-24">
      <div data-reveal className="container-page grid gap-9 md:grid-cols-[1fr_1.2fr] md:gap-14">
        <div>
          <p className="eyebrow mb-2.5">{t.eyebrow}</p>
          <h2 id="contact-heading" className="mb-6 text-[clamp(1.9rem,4vw,2.6rem)]">{t.title}</h2>
          <address className="not-italic">
            <dl className="space-y-4">
              <div>
                <dt className="eyebrow text-[0.8rem]!">{t.address}</dt>
                <dd>{d.shop.address}</dd>
              </div>
              <div>
                <dt className="eyebrow text-[0.8rem]!">{t.hours}</dt>
                {site.hours.map((h, i) => (
                  <dd key={h.time}>
                    {d.shop.hours[i]}: {h.time}
                  </dd>
                ))}
              </div>
              <div>
                <dt className="eyebrow text-[0.8rem]!">{t.phone}</dt>
                <dd>
                  <a href={site.phoneHref} className="underline underline-offset-4 hover:text-brand">{site.phone}</a>
                </dd>
              </div>
              <div>
                <dt className="eyebrow text-[0.8rem]!">{t.email}</dt>
                <dd>
                  <a href={`mailto:${site.email}`} className="underline underline-offset-4 hover:text-brand">{site.email}</a>
                </dd>
              </div>
            </dl>
          </address>
        </div>
        <iframe
          title={t.mapTitle}
          src={site.mapEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="min-h-[380px] w-full rounded-[18px] border-0 bg-secondary shadow-[0_10px_30px_rgba(59,42,32,0.08)]"
        />
      </div>
    </section>
  );
}
