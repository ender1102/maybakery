"use client";

import { useState } from "react";
import { Check, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/store/cart";
import { useI18n } from "@/components/i18n-provider";
import { fmt } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function AddToCartButton({
  slug,
  name,
  qty = 1,
  size = "sm",
  className,
  openCart = false,
  compact = false,
}: {
  slug: string;
  name: string;
  qty?: number;
  size?: "sm" | "default" | "lg";
  className?: string;
  openCart?: boolean;
  compact?: boolean;
}) {
  const add = useCart((s) => s.add);
  const setOpen = useCart((s) => s.setOpen);
  const [added, setAdded] = useState(false);
  const { dict } = useI18n();
  const t = dict.common;

  return (
    <Button
      size={size}
      className={cn(added && "bg-caramel-dark", className)}
      aria-label={fmt(t.addAria, { name })}
      onClick={() => {
        add(slug, qty);
        setAdded(true);
        setTimeout(() => setAdded(false), 1400);
        if (openCart) setOpen(true);
      }}
    >
      {added ? <Check /> : <Plus />}
      {added ? t.added : compact ? t.add : t.addToCart}
    </Button>
  );
}
