import Image from "next/image";
import { getDictionary, type Locale } from "@/lib/i18n";

export function About({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).about;
  return (
    <section id="gioi-thieu" aria-labelledby="about-heading" className="bg-secondary py-18 md:py-24">
      <div className="container-page grid items-center gap-9 md:grid-cols-2 md:gap-16">
        <div data-reveal className="relative aspect-[4/3] overflow-hidden rounded-[18px] shadow-[0_10px_30px_rgba(59,42,32,0.08)] md:aspect-[4/5]">
          <Image src="/images/about.jpg" alt={t.imageAlt} fill sizes="(max-width: 768px) 92vw, 540px" className="scale-[1.12] object-cover" data-parallax />
        </div>
        <div data-reveal>
          <p className="eyebrow mb-2.5">{t.eyebrow}</p>
          <h2 id="about-heading" className="mb-5 text-[clamp(1.9rem,4vw,2.6rem)]">{t.title}</h2>
          <p className="mb-3.5 text-muted-foreground">{t.p1}</p>
          <p className="text-muted-foreground">{t.p2}</p>
          <dl className="mt-7 flex flex-wrap gap-9">
            {t.stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse">
                <dt className="text-sm text-muted-foreground">{s.label}</dt>
                <dd className="font-heading text-[2rem] font-semibold text-caramel">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
