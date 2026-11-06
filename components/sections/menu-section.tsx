"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import gsap from "gsap";
import { MenuCard } from "@/components/menu-card";
import { useI18n } from "@/components/i18n-provider";
import { getCategories, getMenu, type CategoryId } from "@/lib/data";
import { cn } from "@/lib/utils";
import { fmt } from "@/lib/i18n";

type Filter = "tat-ca" | CategoryId;

export function MenuSection() {
  const { locale, dict } = useI18n();
  const [active, setActive] = useState<Filter>("tat-ca");
  const menu = getMenu(locale);
  const filters: { id: Filter; name: string }[] = [{ id: "tat-ca", name: dict.menu.all }, ...getCategories(locale)];
  const items = active === "tat-ca" ? menu : menu.filter((m) => m.category === active);

  // Kệ bánh cuộn ngang: theo dõi đã chạm đầu/cuối kệ chưa để bật/tắt mũi tên và vệt mờ hai bên
  const shelf = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: true, page: 0, pages: 1 });
  // Đo kệ: mỗi "trang" của carousel = số thẻ nhìn thấy cùng lúc
  const measure = () => {
    const el = shelf.current;
    const card = el?.querySelector("li");
    if (!el || !card) return null;
    const step = card.getBoundingClientRect().width + 24;
    const perView = Math.max(1, Math.floor((el.clientWidth + 24) / step));
    const max = el.scrollWidth - el.clientWidth;
    return { el, step, perView, max };
  };
  const updateEdge = useCallback(() => {
    const m = measure();
    if (!m) return;
    const { el, step, perView, max } = m;
    const count = el.querySelectorAll("li").length;
    const pages = max <= 4 ? 1 : Math.ceil(count / perView);
    const end = el.scrollLeft >= max - 4;
    const page = end ? pages - 1 : Math.min(pages - 1, Math.round(el.scrollLeft / (step * perView)));
    setEdge({ start: el.scrollLeft <= 4, end, page, pages });
  }, []);
  useEffect(() => {
    const el = shelf.current;
    if (!el) return;
    el.scrollLeft = 0;
    updateEdge();
    el.addEventListener("scroll", updateEdge, { passive: true });
    const ro = new ResizeObserver(updateEdge);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", updateEdge);
      ro.disconnect();
    };
  }, [active, updateEdge]);
  // Trên máy tính: lăn chuột khi rê vào kệ sẽ cuộn ngang (hết kệ thì trang cuộn tiếp), và kéo kệ bằng chuột
  useEffect(() => {
    const el = shelf.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let target = el.scrollLeft;

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return; // trackpad vuốt ngang: để trình duyệt tự xử lý
      const max = el.scrollWidth - el.clientWidth;
      if (max <= 0) return;
      const delta = e.deltaY * (e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? el.clientWidth : 1);
      if ((delta < 0 && el.scrollLeft <= 1) || (delta > 0 && el.scrollLeft >= max - 1)) return;
      e.preventDefault();
      if (!gsap.isTweening(el)) target = el.scrollLeft;
      target = gsap.utils.clamp(0, max, target + delta);
      if (reduce) el.scrollLeft = target;
      else gsap.to(el, { scrollLeft: target, duration: 0.5, ease: "power3.out", overwrite: true });
    };

    let down = false;
    let moved = false;
    let startX = 0;
    let startLeft = 0;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      down = true;
      moved = false;
      startX = e.clientX;
      startLeft = el.scrollLeft;
      gsap.killTweensOf(el);
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 5) {
        moved = true;
        el.setPointerCapture(e.pointerId);
        el.dataset.dragging = "";
      }
      if (moved) el.scrollLeft = startLeft - dx;
    };
    const onUp = (e: PointerEvent) => {
      if (!down) return;
      down = false;
      delete el.dataset.dragging;
      if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
    };
    // Vừa kéo xong thì không tính là bấm vào thẻ món
    const onClick = (e: MouseEvent) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
        moved = false;
      }
    };
    const onDragStart = (e: DragEvent) => e.preventDefault();

    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    el.addEventListener("click", onClick, true);
    el.addEventListener("dragstart", onDragStart);
    return () => {
      gsap.killTweensOf(el);
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      el.removeEventListener("click", onClick, true);
      el.removeEventListener("dragstart", onDragStart);
    };
  }, []);

  // Chuyển tới một trang của carousel (mũi tên = trang trước/sau, chấm = trang bất kỳ)
  const goTo = (page: number) => {
    const m = measure();
    if (!m) return;
    const left = gsap.utils.clamp(0, m.max, page * m.perView * m.step);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.to(m.el, { scrollLeft: left, duration: reduce ? 0 : 0.6, ease: "power2.inOut", overwrite: true });
  };
  const fade = 48;
  const mask = `linear-gradient(90deg, ${edge.start ? "#000" : "transparent"} 0, #000 ${fade}px, #000 calc(100% - ${fade}px), ${edge.end ? "#000" : "transparent"} 100%)`;

  return (
    <section id="menu" aria-labelledby="menu-heading" className="py-18 md:py-24">
      <div className="container-page">
        <div data-reveal className="mb-10 text-center">
          <p className="eyebrow mb-2.5">{dict.menu.eyebrow}</p>
          <h2 id="menu-heading" className="text-[clamp(1.9rem,4vw,2.6rem)]">{dict.menu.title}</h2>
        </div>

        <div role="group" aria-label={dict.menu.filterLabel} className="mb-10 flex flex-wrap justify-center gap-2.5">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={active === f.id}
              onClick={() => setActive(f.id)}
              className={cn(
                "cursor-pointer rounded-full border-[1.5px] px-5 py-2 text-[0.95rem] font-medium transition-colors",
                active === f.id ? "border-foreground bg-foreground text-background" : "border-border bg-card hover:border-caramel"
              )}
            >
              {f.name}
            </button>
          ))}
        </div>

        <div className="relative">
          <div
            ref={shelf}
            role="region"
            aria-roledescription="carousel"
            aria-label={dict.menu.shelfLabel}
            tabIndex={0}
            style={{ maskImage: mask, WebkitMaskImage: mask }}
            className="overflow-x-auto overscroll-x-contain rounded-xl px-2 pt-3 pb-12 outline-none select-none pointer-fine:cursor-grab data-dragging:cursor-grabbing pointer-coarse:snap-x pointer-coarse:snap-mandatory [scrollbar-width:none] focus-visible:ring-[3px] focus-visible:ring-ring/50 [&::-webkit-scrollbar]:hidden"
          >
            <div className="relative mx-auto w-max">
              <ul className="flex gap-6">
                {items.map((item) => (
                  <li key={`${active}-${item.slug}`} data-reveal className="grid w-[78vw] max-w-[300px] flex-none snap-start scroll-ml-2 sm:w-[264px]">
                    <MenuCard item={item} sizes="(max-width: 640px) min(78vw, 300px), 264px" />
                  </li>
                ))}
              </ul>
              {/* Tấm gỗ của kệ */}
              <div
                aria-hidden
                className="absolute inset-x-[-10px] -bottom-[22px] h-[18px] rounded-[5px] bg-[linear-gradient(180deg,#e2b07a_0%,#c08650_40%,#93602f_100%)] shadow-[0_16px_22px_-8px_rgba(59,42,32,0.45)] dark:brightness-[.7]"
              />
            </div>
          </div>

          {/* Mũi tên hai bên (ẩn trên màn hình cảm ứng, ở đó vuốt là đủ) */}
          {(
            [
              [-1, edge.start, dict.menu.prev, ChevronLeft, "left-0 -translate-x-1/2 md:-left-2"],
              [1, edge.end, dict.menu.next, ChevronRight, "right-0 translate-x-1/2 md:-right-2"],
            ] as const
          ).map(([dir, hidden, label, Icon, pos]) => (
            <button
              key={dir}
              type="button"
              onClick={() => goTo(edge.page + dir)}
              aria-label={label}
              tabIndex={hidden ? -1 : 0}
              className={cn(
                "absolute top-[38%] z-10 grid size-12 cursor-pointer place-items-center rounded-full bg-card text-foreground shadow-[0_8px_24px_rgba(59,42,32,0.18)] transition-[opacity,transform,background-color] duration-300 hover:bg-primary hover:text-primary-foreground pointer-coarse:hidden",
                pos,
                hidden && "pointer-events-none opacity-0"
              )}
            >
              <Icon className="size-5" aria-hidden />
            </button>
          ))}
        </div>

        {/* Chấm trang */}
        {edge.pages > 1 && (
          <div className="mt-1 flex justify-center gap-1">
            {Array.from({ length: edge.pages }, (_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={fmt(dict.menu.page, { n: i + 1 })}
                aria-current={i === edge.page ? "true" : undefined}
                className="grid h-6 min-w-6 cursor-pointer place-items-center"
              >
                <span className={cn("block h-2 rounded-full transition-all duration-300", i === edge.page ? "w-7 bg-primary" : "w-2 bg-foreground/20 hover:bg-foreground/40")} />
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
