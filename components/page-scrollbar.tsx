"use client";

import { useEffect, useRef, useState } from "react";

// Thanh cuộn nổi cho cả trang (giống ScrollArea nhưng trang vẫn cuộn bằng cuộn gốc của trình duyệt,
// nên GSAP, link #menu, phím tắt và Ctrl+F vẫn chạy bình thường).
// Thanh cuộn gốc được ẩn trong globals.css; đây chỉ là phần hiển thị + kéo tay cầm.
export function PageScrollbar() {
  const thumb = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [dragging, setDragging] = useState(false);
  const hideTimer = useRef<number | undefined>(undefined);
  const size = useRef({ thumbH: 0, track: 0, max: 0 });

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      const vh = window.innerHeight;
      const docH = document.documentElement.scrollHeight;
      const max = Math.max(0, docH - vh);
      const thumbH = max === 0 ? 0 : Math.max(48, (vh * vh) / docH);
      size.current = { thumbH, track: vh - thumbH - 8, max };
      const el = thumb.current;
      if (!el) return;
      el.style.height = `${thumbH}px`;
      el.style.transform = `translateY(${max === 0 ? 0 : (window.scrollY / max) * size.current.track}px)`;
      el.style.display = max === 0 ? "none" : "block";
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
      setVisible(true);
      window.clearTimeout(hideTimer.current);
      hideTimer.current = window.setTimeout(() => setVisible(false), 1200);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    // Chiều cao trang thay đổi khi GSAP ghim các đoạn, ảnh tải xong, lọc menu...
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(hideTimer.current);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      ro.disconnect();
    };
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    const startY = e.clientY;
    const startScroll = window.scrollY;
    const { track, max } = size.current;
    const target = e.currentTarget;
    target.setPointerCapture(e.pointerId);
    setDragging(true);
    const move = (ev: PointerEvent) => {
      const ratio = track > 0 ? max / track : 0;
      window.scrollTo({ top: startScroll + (ev.clientY - startY) * ratio, behavior: "instant" });
    };
    const up = () => {
      setDragging(false);
      target.removeEventListener("pointermove", move);
      target.removeEventListener("pointerup", up);
      target.removeEventListener("pointercancel", up);
    };
    target.addEventListener("pointermove", move);
    target.addEventListener("pointerup", up);
    target.addEventListener("pointercancel", up);
  };

  return (
    <div aria-hidden className="group fixed inset-y-0 right-0 z-[60] w-3.5 pointer-coarse:hidden">
      <div
        ref={thumb}
        onPointerDown={onPointerDown}
        className={`pointer-events-auto absolute top-1 right-[3px] w-1.5 cursor-grab touch-none rounded-full bg-caramel/70 transition-[opacity,width,background-color] duration-300 group-hover:w-2 hover:bg-caramel active:cursor-grabbing ${
          visible || dragging ? "opacity-100" : "opacity-0 group-hover:opacity-100"
        }`}
        style={{ display: "none" }}
      />
    </div>
  );
}
