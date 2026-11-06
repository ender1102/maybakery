"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Hiệu ứng nhẹ cho các phần dưới hero:
// - [data-reveal]: hiện dần + trượt lên khi cuộn tới (các phần tử vào cùng lúc thì hiện lần lượt)
// - [data-parallax]: ảnh trôi nhẹ trong khung khi cuộn
// Đặt component này cuối trang để được tạo sau các đoạn ghim (hero, "Từ bột đến lò").
export function ScrollEffects() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const items = gsap.utils.toArray<HTMLElement>("[data-reveal]");
      gsap.set(items, { autoAlpha: 0, y: 32 });
      const show = (batch: Element[]) =>
        gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power2.out", overwrite: true });
      ScrollTrigger.batch(items, { start: "top 90%", onEnter: show, onLeave: show, onEnterBack: show });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      });
    });
  });
  return null;
}
