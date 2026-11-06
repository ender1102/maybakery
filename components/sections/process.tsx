"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useI18n } from "@/components/i18n-provider";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const photos = ["step-knead", "step-proof", "step-bake", "step-done"];

// Nguyên liệu bay quanh khung ảnh; data-depth = số px trôi lên khi cuộn hết đoạn này
const ingredients = [
  { src: "/images/process/ing-egg.webp", w: 320, h: 283, depth: 140, className: "-left-6 -top-8 w-16 md:-left-12 md:w-24" },
  { src: "/images/process/ing-wheat.webp", w: 320, h: 348, depth: 260, className: "-right-4 top-[8%] w-14 md:-right-14 md:w-24" },
  { src: "/images/process/ing-butter.webp", w: 320, h: 241, depth: 200, className: "-bottom-6 -right-4 w-20 md:-right-10 md:-bottom-10 md:w-32" },
];

export function Process() {
  const { dict } = useI18n();
  const t = dict.process;
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ motion: "(prefers-reduced-motion: no-preference)", desktop: "(min-width: 768px)" }, (ctx) => {
        const { motion, desktop } = ctx.conditions as { motion: boolean; desktop: boolean };
        if (!motion) return;
        const q = gsap.utils.selector(root);
        const steps = q("[data-step]");
        const frames = q("[data-photo]");
        const count = q("[data-count]")[0];
        const n = steps.length;

        gsap.set(steps.slice(1), { autoAlpha: 0, y: 30 });
        gsap.set(frames.slice(1), { autoAlpha: 0, yPercent: 140, rotate: 6 });

        let current = 0;
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          onUpdate() {
            // Chuyển bước ở giữa mỗi đoạn chuyển cảnh (thời điểm 0.75, 1.75, 2.75)
            const idx = gsap.utils.clamp(0, n - 1, Math.floor(tl.time() + 0.25));
            if (idx !== current && count) {
              current = idx;
              count.textContent = String(idx + 1).padStart(2, "0");
            }
          },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "+=300%",
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
          },
        });

        for (let i = 1; i < n; i++) {
          const at = i - 0.5;
          tl.to(steps[i - 1], { autoAlpha: 0, y: -30, duration: 0.3, ease: "power1.in" }, at)
            .to(steps[i], { autoAlpha: 1, y: 0, duration: 0.3, ease: "power1.out" }, at + 0.2)
            .to(frames[i], { autoAlpha: 1, yPercent: 0, rotate: i % 2 ? -2 : 2, duration: 0.5, ease: "power2.out" }, at)
            .to(frames[i - 1], { scale: 0.9, rotate: i % 2 ? 4 : -4, duration: 0.5 }, at);
        }
        tl.fromTo(q("[data-bar]"), { scaleX: 1 / n }, { scaleX: 1, duration: n - 1 }, 0.5).to({}, { duration: 0.4 });
        tl.to(
          q("[data-depth]"),
          {
            y: (_, el: HTMLElement) => -Number(el.dataset.depth) * (desktop ? 1 : 0.35),
            rotate: (i) => (i % 2 ? 25 : -25),
            duration: tl.duration(),
          },
          0
        );
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} id="tu-bot-den-lo" aria-labelledby="process-heading" className="relative overflow-hidden">
      <div className="container-page grid items-center gap-10 py-18 md:grid-cols-[1fr_1.1fr] md:gap-16 md:py-24 motion-safe:h-svh motion-safe:min-h-[640px] motion-safe:grid-rows-[auto_1fr] motion-safe:gap-6 motion-safe:pt-[88px] motion-safe:pb-8 md:motion-safe:grid-rows-1 md:motion-safe:py-0">
        {/* Chữ */}
        <div>
          <p className="eyebrow mb-2.5">{t.eyebrow}</p>
          <h2 id="process-heading" className="text-[clamp(1.9rem,4vw,2.6rem)]">
            {t.title}
          </h2>

          <div aria-hidden className="mt-4 hidden items-center gap-3 text-sm font-semibold motion-safe:flex md:mt-6">
            <span className="whitespace-nowrap text-muted-foreground">
              {t.stepLabel} <span data-count className="text-brand">01</span> / {String(t.steps.length).padStart(2, "0")}
            </span>
            <span className="h-1 w-full max-w-40 overflow-hidden rounded-full bg-border">
              <span data-bar className="block h-full origin-left bg-primary" style={{ transform: `scaleX(${1 / t.steps.length})` }} />
            </span>
          </div>

          <ol className="relative mt-6 space-y-6 motion-safe:min-h-[7.5rem] motion-safe:space-y-0 md:motion-safe:min-h-[9rem]">
            {t.steps.map((s, i) => (
              <li key={s.title} data-step className="motion-safe:absolute motion-safe:inset-x-0 motion-safe:top-0 motion-safe:not-first:opacity-0">
                <h3 className="mb-2 text-2xl md:text-3xl">
                  <span className="mr-2 font-sans text-base font-semibold text-brand">{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </h3>
                <p className="max-w-[440px] text-muted-foreground md:text-lg">{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Ảnh xếp chồng + nguyên liệu bay */}
        <div className="flex h-full min-h-0 items-center justify-center">
          <div className="relative aspect-square w-[min(78vw,100%,480px)] motion-safe:w-[min(78vw,38svh,480px)] md:motion-safe:w-[min(100%,62svh,480px)]">
            {photos.map((p, i) => (
              <div
                key={p}
                data-photo
                className={cn(
                  "absolute inset-0 overflow-hidden rounded-[28px] shadow-[0_18px_40px_rgba(59,42,32,0.18)]",
                  "motion-safe:not-first:opacity-0 motion-reduce:not-first:hidden"
                )}
              >
                <Image src={`/images/process/${p}.webp`} alt={t.steps[i].imageAlt} fill sizes="(max-width: 768px) 78vw, 480px" className="object-cover" />
              </div>
            ))}
            {ingredients.map((g) => (
              <div key={g.src} aria-hidden data-depth={g.depth} className={cn("pointer-events-none absolute z-10", g.className)}>
                <Image src={g.src} alt="" width={g.w} height={g.h} sizes="128px" className="h-auto w-full drop-shadow-[0_10px_14px_rgba(59,42,32,0.25)]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
