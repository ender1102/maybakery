"use client";

import Image from "next/image";
import { useEffect, useId, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, Info, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { QtyControl } from "@/components/cart-sheet";
import { cartTotal, useCart } from "@/store/cart";
import { getItem, getMenu } from "@/lib/data";
import { useI18n } from "@/components/i18n-provider";
import { fmt } from "@/lib/i18n";
import { createOrderSchema, tomorrowISO, type OrderInput, type OrderValues } from "@/lib/order-schema";
import { site } from "@/lib/site";
import { formatPrice } from "@/lib/utils";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="text-sm text-destructive">
      {message}
    </p>
  );
}

type Summary = { name: string; phone: string; date: string; lines: { slug: string; qty: number }[]; total: number };

export function OrderSection() {
  const { locale, dict } = useI18n();
  const t = dict.order;
  const schema = useMemo(() => createOrderSchema(dict.validation), [dict]);
  const menu = getMenu(locale);
  const lines = useCart((s) => s.lines);
  const add = useCart((s) => s.add);
  const remove = useCart((s) => s.remove);
  const clear = useCart((s) => s.clear);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [minDate, setMinDate] = useState("");
  const uid = useId();
  const ids = { name: `${uid}-name`, phone: `${uid}-phone`, date: `${uid}-date`, note: `${uid}-note`, items: `${uid}-items`, add: `${uid}-add` };

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitted, isSubmitting },
  } = useForm<OrderInput, unknown, OrderValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", phone: "", date: "", note: "", items: [] },
  });

  // Ngày tối thiểu tính trên trình duyệt để đúng múi giờ của khách
  useEffect(() => {
    const t = tomorrowISO();
    setMinDate(t);
    setValue("date", t);
  }, [setValue]);

  // Đồng bộ giỏ hàng (Zustand) vào trường "items" của form
  useEffect(() => {
    setValue(
      "items",
      lines.map((l) => ({ slug: l.slug, qty: l.qty })),
      { shouldValidate: isSubmitted }
    );
  }, [lines, setValue, isSubmitted]);

  const onSubmit = (values: OrderValues) => {
    setSummary({
      name: values.name,
      phone: values.phone,
      date: values.date,
      lines: values.items.map((i) => ({ slug: i.slug, qty: i.qty })),
      total: cartTotal(values.items),
    });
    clear();
  };

  const startOver = () => {
    setSummary(null);
    reset({ name: "", phone: "", date: tomorrowISO(), note: "", items: [] });
  };

  const total = cartTotal(lines);
  const itemsError = errors.items?.message ?? errors.items?.root?.message ?? (Array.isArray(errors.items) ? errors.items.find(Boolean)?.qty?.message : undefined);

  return (
    <section id="dat-banh" aria-labelledby="order-heading" className="bg-secondary py-18 md:py-24">
      <div data-reveal className="container-page grid items-start gap-9 md:grid-cols-[1fr_1.3fr] md:gap-14">
        <div>
          <p className="eyebrow mb-2.5">{t.eyebrow}</p>
          <h2 id="order-heading" className="mb-3.5 text-[clamp(1.9rem,4vw,2.6rem)]">{t.title}</h2>
          <p className="text-muted-foreground">{t.lead}</p>
          <div className="mt-4 flex gap-3 rounded-xl border-l-4 border-caramel bg-card p-4 text-[0.92rem]">
            <Info className="mt-0.5 size-5 shrink-0 text-caramel" aria-hidden />
            <p>
              <strong>{t.noteLabel}</strong> {t.noteText}{" "}
              <a href={site.phoneHref} className="font-semibold text-brand underline underline-offset-2">{site.phone}</a>.
            </p>
          </div>
        </div>

        {summary ? (
          <Card className="flex flex-col items-center gap-3 p-8 text-center animate-fade-up" role="status">
            <div className="grid size-16 place-items-center rounded-full bg-accent text-accent-foreground">
              <Check className="size-8" strokeWidth={3} />
            </div>
            <h3 className="text-[1.8rem] font-semibold">{t.successTitle}</h3>
            <p className="max-w-md text-muted-foreground">
              {fmt(t.successText, {
                name: summary.name,
                items: summary.lines.map((l) => `${l.qty} × ${getItem(l.slug, locale)?.name ?? l.slug}`).join(", "),
                total: formatPrice(summary.total, locale),
                date: new Date(summary.date + "T00:00:00").toLocaleDateString(locale === "en" ? "en-GB" : "vi-VN"),
              })}
            </p>
            <p className="max-w-md rounded-xl bg-secondary p-3 text-sm">
              {t.successDemo}{" "}
              <a href={site.phoneHref} className="font-semibold text-brand underline">{site.phone}</a> {t.successDemoEnd}
            </p>
            <Button variant="dark" className="mt-2" onClick={startOver}>{t.orderMore}</Button>
          </Card>
        ) : (
          <Card className="p-6 sm:p-8">
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5" aria-describedby={itemsError ? ids.items : undefined}>
              {/* Món đã chọn */}
              <fieldset className="flex flex-col gap-3">
                <legend className="mb-2 text-sm font-medium">{t.itemsLegend}</legend>
                {lines.length === 0 ? (
                  <p className="rounded-xl border-[1.5px] border-dashed bg-background px-4 py-3 text-sm text-muted-foreground">{t.itemsEmpty}</p>
                ) : (
                  <ul className="flex flex-col divide-y rounded-xl border-[1.5px] bg-background">
                    {lines.map((l) => {
                      const item = getItem(l.slug, locale);
                      if (!item) return null;
                      return (
                        <li key={l.slug} className="flex items-center gap-3 p-3">
                          <div className="relative size-12 shrink-0 overflow-hidden rounded-lg">
                            <Image src={`/images/${item.image}`} alt="" fill sizes="48px" className="object-cover" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate font-medium">{item.name}</p>
                            <p className="text-sm text-brand">{formatPrice(item.price * l.qty, locale)}</p>
                          </div>
                          <QtyControl slug={l.slug} qty={l.qty} />
                          <button type="button" onClick={() => remove(l.slug)} aria-label={fmt(dict.common.remove, { name: item.name })} className="rounded-full p-1.5 text-muted-foreground hover:bg-secondary hover:text-destructive">
                            <Trash2 className="size-4" />
                          </button>
                        </li>
                      );
                    })}
                    <li className="flex justify-between p-3 font-semibold">
                      <span>{dict.common.total}</span>
                      <span className="text-brand">{formatPrice(total, locale)}</span>
                    </li>
                  </ul>
                )}
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor={ids.add} className="sr-only">{t.addItem}</Label>
                  <select
                    id={ids.add}
                    value=""
                    onChange={(e) => e.target.value && add(e.target.value)}
                    aria-invalid={!!itemsError}
                    className="h-11 w-full cursor-pointer rounded-xl border-[1.5px] border-input bg-background px-3 text-base outline-none focus-visible:border-primary aria-invalid:border-destructive"
                  >
                    <option value="">{t.addItemPlaceholder}</option>
                    {menu.map((m) => (
                      <option key={m.slug} value={m.slug}>
                        {m.name} — {formatPrice(m.price, locale)}
                      </option>
                    ))}
                  </select>
                </div>
                <FieldError id={ids.items} message={itemsError} />
              </fieldset>

              <div className="flex flex-col gap-1.5">
                <Label htmlFor={ids.name}>{t.name}</Label>
                <Input id={ids.name} autoComplete="name" placeholder={t.namePlaceholder} aria-invalid={!!errors.name} aria-describedby={errors.name ? `${ids.name}-err` : undefined} {...register("name")} />
                <FieldError id={`${ids.name}-err`} message={errors.name?.message} />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor={ids.phone}>{t.phone}</Label>
                  <Input id={ids.phone} type="tel" inputMode="tel" autoComplete="tel" placeholder="0901 234 567" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? `${ids.phone}-err` : undefined} {...register("phone")} />
                  <FieldError id={`${ids.phone}-err`} message={errors.phone?.message} />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor={ids.date}>{t.date}</Label>
                  <Input id={ids.date} type="date" min={minDate || undefined} aria-invalid={!!errors.date} aria-describedby={errors.date ? `${ids.date}-err` : undefined} {...register("date")} />
                  <FieldError id={`${ids.date}-err`} message={errors.date?.message} />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label htmlFor={ids.note}>{t.note} <span className="font-normal text-muted-foreground">{t.optional}</span></Label>
                <Textarea id={ids.note} rows={3} placeholder={t.notePlaceholder} aria-invalid={!!errors.note} {...register("note")} />
                <FieldError id={`${ids.note}-err`} message={errors.note?.message} />
              </div>

              <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                {t.submit}{lines.length > 0 ? ` · ${formatPrice(total, locale)}` : ""}
              </Button>
            </form>
          </Card>
        )}
      </div>
    </section>
  );
}
