import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Be_Vietnam_Pro, Playfair_Display } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CartHydrator, CartSheet } from "@/components/cart-sheet";
import { ThemeProvider } from "@/components/theme-provider";
import { I18nProvider } from "@/components/i18n-provider";
import { getDictionary, hasLocale, languageAlternates, localePath, locales, ogLocales } from "@/lib/i18n";
import { site } from "@/lib/site";
import { PageScrollbar } from "@/components/page-scrollbar";
import "../globals.css";

const beVietnam = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-be-vietnam",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["vietnamese", "latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

type Props = { params: Promise<{ lang: string }> };

// Sinh sẵn trang cho cả hai ngôn ngữ; ngôn ngữ lạ trả về 404
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang).meta;
  const home = localePath(lang, "/");
  return {
    metadataBase: new URL(site.url),
    title: { default: t.title, template: `%s | ${site.name}` },
    description: t.description,
    applicationName: site.name,
    keywords: t.keywords,
    authors: [{ name: site.name }],
    creator: site.name,
    alternates: { canonical: home, languages: languageAlternates("/") },
    openGraph: {
      type: "website",
      locale: ogLocales[lang],
      alternateLocale: locales.filter((l) => l !== lang).map((l) => ogLocales[l]),
      url: home,
      siteName: site.name,
      title: `${site.name} — ${t.tagline}`,
      description: t.description,
      images: [{ url: site.ogImage, width: 1024, height: 1024, alt: t.ogAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${site.name} — ${t.tagline}`,
      description: t.description,
      images: [site.ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    },
    formatDetection: { telephone: true, address: true, email: true },
    category: "food",
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbf6ee" },
    { media: "(prefers-color-scheme: dark)", color: "#1a120d" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children, params }: Props & { children: React.ReactNode }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    // suppressHydrationWarning: next-themes thêm class "dark" vào <html> trước khi React chạy
    <html lang={lang} className={`${beVietnam.variable} ${playfair.variable}`} suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <I18nProvider locale={lang} dict={dict}>
            <a href="#noi-dung" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-card focus:px-4 focus:py-2 focus:shadow">
              {dict.common.skipToContent}
            </a>
            <CartHydrator />
            <SiteHeader />
            <main id="noi-dung">{children}</main>
            <SiteFooter locale={lang} />
            <CartSheet />
            <PageScrollbar />
          </I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
