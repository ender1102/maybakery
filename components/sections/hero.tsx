"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { Cherry, Flame, Milk, Mouse, Wheat } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/components/i18n-provider";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

// Mây trôi: data-depth = số px trôi lên khi cuộn hết đoạn hero (càng gần càng trôi nhanh)
const clouds = [
  { src: "/images/hero/cloud-a.webp", w: 900, h: 487, depth: 160, className: "left-[-8%] top-[14%] w-[46vw] max-w-[560px] opacity-90" },
  { src: "/images/hero/cloud-b.webp", w: 1005, h: 336, depth: 90, className: "right-[-14%] top-[8%] w-[52vw] max-w-[680px] opacity-80 -scale-x-100" },
  { src: "/images/hero/cloud-a.webp", w: 900, h: 487, depth: 320, className: "right-[-6%] top-[46%] w-[34vw] max-w-[420px]" },
  { src: "/images/hero/cloud-b.webp", w: 1005, h: 336, depth: 420, className: "left-[-20%] top-[62%] w-[60vw] max-w-[760px] opacity-95" },
];

// Vị trí 4 nhãn quanh bánh (khớp với lớp tương ứng trên ảnh mặt cắt)
const calloutPos = [
  "-left-[14vw] bottom-full mb-1 md:bottom-auto md:left-[100%] md:top-[2%] md:mb-0 md:ml-6",
  "-right-[14vw] bottom-full mb-1 md:bottom-auto md:right-[100%] md:top-[30%] md:mb-0 md:mr-6 md:flex-row-reverse md:text-right",
  "-left-[14vw] top-full mt-1 md:left-auto md:right-[100%] md:top-[64%] md:mt-0 md:mr-6 md:flex-row-reverse md:text-right",
  "-right-[14vw] top-full mt-1 md:right-auto md:left-[100%] md:top-[58%] md:mt-0 md:ml-6",
];
const calloutIcons = [Cherry, Milk, Wheat, Flame];

export function Hero() {
  const { dict } = useI18n();
  const t = dict.hero;
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        { motion: "(prefers-reduced-motion: no-preference)", desktop: "(min-width: 768px)" },
        (ctx) => {
          const { motion, desktop } = ctx.conditions as { motion: boolean; desktop: boolean };
          // Người dùng bật "giảm chuyển động": giữ bản tĩnh, không ghim, không bay chữ
          if (!motion) return;

          const q = gsap.utils.selector(root);
          const title = new SplitText(q("[data-title]"), { type: "words,chars" });
          const title2 = new SplitText(q("[data-title2]"), { type: "words,chars" });

          // --- Hiệu ứng mở đầu khi vào trang (không phụ thuộc thanh cuộn) ---
          gsap.from(title.words, { yPercent: 60, opacity: 0, rotate: 4, stagger: 0.06, duration: 0.9, ease: "back.out(1.7)" });
          // Không làm mờ bánh từ trong suốt: bánh là hình lớn nhất màn hình đầu (LCP), phải hiện ngay
          gsap.from(q("[data-cake-in]"), { y: -50, scale: 0.85, duration: 1.2, delay: 0.15, ease: "elastic.out(1, 0.75)" });
          gsap.from(q("[data-intro]"), { y: 24, opacity: 0, duration: 0.7, stagger: 0.1, delay: 0.45, ease: "power2.out" });
          q("[data-drift]").forEach((el, i) => {
            gsap.to(el, { x: i % 2 ? 36 : -36, duration: 7 + i * 1.5, repeat: -1, yoyo: true, ease: "sine.inOut" });
          });

          // --- Chuỗi hiệu ứng theo thanh cuộn: ghim hero, lật bánh, hiện nhãn, đổi tiêu đề ---
          gsap.set(q("[data-title2]"), { autoAlpha: 1 });
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: desktop ? "+=220%" : "+=170%",
              pin: true,
              scrub: 0.8,
              anticipatePin: 1,
            },
          });

          tl.to(
            title.chars,
            {
              y: () => gsap.utils.random(-280, -120),
              x: () => gsap.utils.random(-90, 90),
              rotate: () => gsap.utils.random(-60, 60),
              opacity: 0,
              stagger: { each: 0.008, from: "random" },
              duration: 0.3,
              ease: "power1.in",
            },
            0
          )
            .to(q("[data-intro]"), { y: 40, opacity: 0, duration: 0.2 }, 0)
            .to(q("[data-depth]"), { y: (_, el: HTMLElement) => -Number(el.dataset.depth) * (desktop ? 1 : 0.6), duration: 1 }, 0)
            .to(q("[data-sky-warm]"), { opacity: 1, duration: 0.8 }, 0.1)
            .to(q("[data-flip]"), { rotateY: 180, duration: 0.45, ease: "power2.inOut" }, 0.12)
            .to(q("[data-cake]"), { scale: desktop ? 0.94 : 0.85, duration: 0.45, ease: "power2.inOut" }, 0.12)
            .fromTo(q("[data-counter]"), { yPercent: 100, autoAlpha: 1 }, { yPercent: 0, autoAlpha: 1, duration: 0.5, ease: "power2.out" }, 0.2)
            .fromTo(
              q("[data-callout]"),
              { autoAlpha: 0, scale: 0.7, y: 16 },
              { autoAlpha: 1, scale: 1, y: 0, stagger: 0.06, duration: 0.18, ease: "back.out(2)" },
              0.5
            )
            .from(
              title2.chars,
              {
                y: () => gsap.utils.random(120, 240),
                rotate: () => gsap.utils.random(-45, 45),
                opacity: 0,
                stagger: { each: 0.01, from: "random" },
                duration: 0.3,
                ease: "power2.out",
              },
              0.55
            )
            .to({}, { duration: 0.15 });

          return () => {
            title.revert();
            title2.revert();
          };
        }
      );
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      id="trang-chu"
      aria-labelledby="hero-heading"
      className="relative h-svh min-h-[600px] overflow-hidden bg-[linear-gradient(180deg,#4f9bd3_0%,#8cc4e8_45%,#fde7cf_100%)] dark:bg-[linear-gradient(180deg,#0b1530_0%,#26264a_50%,#2a1d18_100%)]"
    >
      {/* Lớp nắng ấm hiện dần khi cuộn */}
      <div
        aria-hidden
        data-sky-warm
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,200,150,0)_20%,rgba(255,186,128,0.55)_100%)] opacity-0 dark:bg-[linear-gradient(180deg,rgba(120,70,40,0)_20%,rgba(120,70,40,0.45)_100%)]"
      />

      {/* Mây */}
      {clouds.map((c, i) => (
        <div key={i} aria-hidden data-depth={c.depth} className={cn("pointer-events-none absolute [mask-image:linear-gradient(90deg,transparent,#000_18%,#000_78%,transparent)]", c.className)}>
          <div data-drift>
            <Image src={c.src} alt="" width={c.w} height={c.h} sizes="50vw" className="h-auto w-full dark:brightness-[.55]" />
          </div>
        </div>
      ))}

      {/* Bàn bếp gỗ trồi lên từ dưới */}
      <div aria-hidden data-counter className="pointer-events-none invisible absolute inset-x-0 bottom-0 flex justify-center">
        <Image
          src="/images/hero/counter.webp"
          alt=""
          width={1024}
          height={416}
          sizes="100vw"
          className="h-[38svh] w-auto max-w-none [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)] md:h-[44svh] dark:brightness-75"
        />
      </div>

      <div className="container-page relative flex h-full flex-col items-center pt-[92px] pb-6 text-center">
        {/* Tiêu đề 1 */}
        <div>
          <p data-intro className="eyebrow mb-2 text-white/90!">
            {t.eyebrow}
          </p>
          <h1
            id="hero-heading"
            data-title
            className="text-[clamp(1.9rem,5.6vw,4.4rem)] leading-[1.08] text-white [text-shadow:0_2px_18px_rgba(20,40,80,0.25)]"
          >
            {t.titleLine1}
            <br />
            <em className="text-[#ffe9c7]">{t.titleLine2}</em>
          </h1>
        </div>

        {/* Bánh + nhãn */}
        <div className="flex w-full flex-1 items-center justify-center py-4">
          <div className="relative aspect-square w-[min(60vw,40svh,420px)]">
            <div data-cake-in className="size-full">
              <div data-cake className="size-full perspective-[1400px]">
                <div data-flip className="relative size-full transform-3d">
                  <Image
                    src="/images/hero/cake-top.webp"
                    alt={t.cakeTopAlt}
                    width={899}
                    height={903}
                    priority
                    fetchPriority="high"
                    sizes="(max-width: 768px) min(60vw, 40svh), 420px"
                    className="absolute inset-0 size-full object-contain drop-shadow-[0_24px_30px_rgba(60,30,10,0.28)] backface-hidden"
                  />
                  <Image
                    src="/images/hero/cake-cut.webp"
                    alt={t.cakeCutAlt}
                    width={876}
                    height={724}
                    loading="eager"
                    sizes="(max-width: 768px) min(60vw, 40svh), 420px"
                    className="absolute inset-0 size-full rotate-y-180 object-contain drop-shadow-[0_24px_30px_rgba(60,30,10,0.28)] backface-hidden"
                  />
                </div>
              </div>
            </div>

            {t.layers.map((l, i) => {
              const Icon = calloutIcons[i];
              return (
                <div
                  key={l.title}
                  data-callout
                  className={cn(
                    "invisible absolute flex w-[42vw] items-center gap-2 text-left md:w-52",
                    calloutPos[i]
                  )}
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-cocoa text-cream shadow-md md:size-10 dark:bg-cream dark:text-cocoa">
                    <Icon className="size-4 md:size-5" aria-hidden />
                  </span>
                  <span className="rounded-xl bg-white/85 px-2.5 py-1.5 text-cocoa shadow-md backdrop-blur-sm dark:bg-card/85 dark:text-foreground">
                    <span className="block text-xs leading-tight font-semibold md:text-sm">{l.title}</span>
                    <span className="hidden text-xs opacity-75 md:block">{l.sub}</span>
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Lời dẫn + nút (biến mất khi cuộn) / Tiêu đề 2 (hiện ra) cùng một chỗ */}
        <div className="relative w-full">
          <div className="flex flex-col items-center text-cocoa dark:text-foreground">
            <p data-intro className="mb-5 max-w-[520px] text-base md:text-lg">
              {t.lead}
            </p>
            <div data-intro className="flex flex-wrap justify-center gap-3">
              <Button asChild size="lg">
                <Link href="#menu">{t.ctaMenu}</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="#dat-banh">{t.ctaOrder}</Link>
              </Button>
            </div>
            <p data-intro className="mt-4 hidden items-center gap-1.5 text-xs opacity-70 md:flex">
              <Mouse className="size-4" aria-hidden />
              {t.scrollHint}
            </p>
          </div>
          <h2
            data-title2
            className="pointer-events-none invisible absolute inset-x-0 bottom-[18%] text-[clamp(2rem,5vw,4rem)] leading-tight text-white [text-shadow:0_3px_20px_rgba(60,30,10,0.45)]"
          >
            {t.layersTitle}
          </h2>
        </div>
      </div>
    </section>
  );
}
