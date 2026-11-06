"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { getPrice, MAX_QTY } from "@/lib/data";

export { MAX_QTY };

export type CartLine = { slug: string; qty: number };

type CartState = {
  lines: CartLine[];
  isOpen: boolean;
  add: (slug: string, qty?: number) => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
  setOpen: (open: boolean) => void;
};

const clamp = (n: number) => Math.min(MAX_QTY, Math.max(1, Math.floor(n) || 1));

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      isOpen: false,
      add: (slug, qty = 1) =>
        set((s) => {
          const existing = s.lines.find((l) => l.slug === slug);
          if (existing) {
            return { lines: s.lines.map((l) => (l.slug === slug ? { ...l, qty: clamp(l.qty + qty) } : l)) };
          }
          return { lines: [...s.lines, { slug, qty: clamp(qty) }] };
        }),
      setQty: (slug, qty) => set((s) => ({ lines: s.lines.map((l) => (l.slug === slug ? { ...l, qty: clamp(qty) } : l)) })),
      remove: (slug) => set((s) => ({ lines: s.lines.filter((l) => l.slug !== slug) })),
      clear: () => set({ lines: [] }),
      setOpen: (isOpen) => set({ isOpen }),
    }),
    {
      name: "tiem-banh-may-gio-hang",
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ lines: s.lines }),
      // Đọc localStorage sau khi trang hiển thị để tránh lệch nội dung giữa server và trình duyệt
      skipHydration: true,
    }
  )
);

export function cartCount(lines: CartLine[]) {
  return lines.reduce((s, l) => s + l.qty, 0);
}

export function cartTotal(lines: CartLine[]) {
  return lines.reduce((s, l) => s + getPrice(l.slug) * l.qty, 0);
}
