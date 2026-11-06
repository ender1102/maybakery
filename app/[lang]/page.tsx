import { notFound } from "next/navigation";
import { Hero } from "@/components/sections/hero";
import { MenuSection } from "@/components/sections/menu-section";
import { About } from "@/components/sections/about";
import { Reviews } from "@/components/sections/reviews";
import { OrderSection } from "@/components/sections/order-form";
import { Contact } from "@/components/sections/contact";
import { Process } from "@/components/sections/process";
import { ScrollEffects } from "@/components/scroll-effects";
import { BakeryJsonLd } from "@/components/json-ld";
import { hasLocale } from "@/lib/i18n";

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <>
      <BakeryJsonLd locale={lang} />
      <Hero />
      <MenuSection />
      <About locale={lang} />
      <Process />
      <Reviews locale={lang} />
      <OrderSection />
      <Contact locale={lang} />
      <ScrollEffects />
    </>
  );
}
