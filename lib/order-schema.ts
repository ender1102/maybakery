import { z } from "zod";
import { MAX_QTY } from "@/lib/data";
import { fmt } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/vi";

function toISODate(d: Date) {
  const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

export function tomorrowISO() {
  return toISODate(new Date(Date.now() + 86400000));
}

// Số di động Việt Nam: 0 hoặc +84, sau đó đầu số 3/5/7/8/9 và 8 chữ số
const VN_PHONE = /^(0|\+84)(3|5|7|8|9)\d{8}$/;

/** Tạo schema với thông báo lỗi theo ngôn ngữ đang chọn */
export function createOrderSchema(m: Dictionary["validation"]) {
  return z.object({
    name: z.string().trim().min(2, m.nameMin).max(60, m.nameMax),
    phone: z
      .string()
      .trim()
      .min(1, m.phoneRequired)
      .transform((v) => v.replace(/[\s.-]/g, ""))
      .refine((v) => VN_PHONE.test(v), m.phoneInvalid),
    date: z
      .string()
      .min(1, m.dateRequired)
      .refine((v) => v >= tomorrowISO(), m.dateMin),
    items: z
      .array(
        z.object({
          slug: z.string(),
          qty: z
            .number({ error: m.qtyNumber })
            .int(m.qtyInt)
            .min(1, m.qtyMin)
            .max(MAX_QTY, fmt(m.qtyMax, { max: MAX_QTY })),
        })
      )
      .min(1, m.itemsMin),
    note: z.string().trim().max(300, m.noteMax).optional(),
  });
}

type OrderSchema = ReturnType<typeof createOrderSchema>;
export type OrderInput = z.input<OrderSchema>;
export type OrderValues = z.output<OrderSchema>;
