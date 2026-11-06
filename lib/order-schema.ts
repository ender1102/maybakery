import * as z from "zod/mini";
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

/** Tạo schema với thông báo lỗi theo ngôn ngữ đang chọn.
 *  Dùng bản "zod/mini" (nhẹ hơn nhiều so với "zod" đầy đủ) để giảm JavaScript tải ở trang chủ. */
export function createOrderSchema(m: Dictionary["validation"]) {
  return z.object({
    name: z.string().check(z.trim(), z.minLength(2, m.nameMin), z.maxLength(60, m.nameMax)),
    phone: z
      .pipe(
        z.string().check(z.trim(), z.minLength(1, m.phoneRequired)),
        z.transform((v: string) => v.replace(/[\s.-]/g, ""))
      )
      .check(z.refine((v) => VN_PHONE.test(v), m.phoneInvalid)),
    date: z.string().check(
      z.minLength(1, m.dateRequired),
      z.refine((v) => v >= tomorrowISO(), m.dateMin)
    ),
    items: z
      .array(
        z.object({
          slug: z.string(),
          qty: z
            .number({ error: m.qtyNumber })
            .check(
              z.refine((v) => Number.isInteger(v), m.qtyInt),
              z.gte(1, m.qtyMin),
              z.lte(MAX_QTY, fmt(m.qtyMax, { max: MAX_QTY }))
            ),
        })
      )
      .check(z.minLength(1, m.itemsMin)),
    note: z.optional(z.string().check(z.trim(), z.maxLength(300, m.noteMax))),
  });
}

type OrderSchema = ReturnType<typeof createOrderSchema>;
export type OrderInput = z.input<OrderSchema>;
export type OrderValues = z.output<OrderSchema>;
