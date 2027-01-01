import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Clock, Minus, Plus, ShoppingBag } from "lucide-react";

import { MENU_ITEMS, type MenuItem } from "@/data/menu";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const CATEGORIES: Array<"All" | MenuItem["category"]> = [
  "All",
  "Meals",
  "Snacks",
  "Drinks",
];

export function MenuPage() {
  const { user } = useAuth();
  const { items, totalItems, totalPrice, addItem, updateQuantity } = useCart();
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>("All");

  const filteredItems =
    selectedCategory === "All"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === selectedCategory);

  const getQty = (id: string) =>
    items.find((entry) => entry.id === id)?.quantity ?? 0;

  return (
    <div className="space-y-5 pb-6">
      <section className="rounded-2xl bg-gradient-to-br from-[#0b74e5] to-[#0055cc] px-5 py-6 text-white shadow-[0_12px_28px_-12px_rgba(11,116,229,0.5)]">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-white/80">
          Lagda Canteen Online Ordering
        </p>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight">
          Good day{user?.idNumber ? `, ${user.idNumber}` : ""}!
        </h1>
        <p className="mt-1 text-xs text-white/85">
          Order your meals, snacks, and drinks ahead of time and skip the recess
          line.
        </p>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Menu categories">
          {CATEGORIES.map((category) => (
            <Button
              key={category}
              role="tab"
              aria-selected={selectedCategory === category}
              size="sm"
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className="rounded-full px-3.5"
            >
              {category}
            </Button>
          ))}
        </div>

        {totalItems > 0 && (
          <Button
            variant="secondary"
            size="sm"
            onClick={() => navigate("/orders")}
            className="gap-1.5 rounded-full"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            {totalItems} · ₱{totalPrice}
          </Button>
        )}
      </div>

      <div className="space-y-3">
        {filteredItems.map((item) => {
          const qty = getQty(item.id);
          return (
            <Card key={item.id} className="overflow-hidden">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="muted">{item.category}</Badge>
                  <span className="inline-flex items-center gap-1 text-[11px] text-[#64748b]">
                    <Clock className="h-3 w-3" />
                    {item.prepTime}
                  </span>
                </div>
                <CardTitle className="pt-2 text-[15px] font-bold text-[#0f172a]">
                  {item.name}
                </CardTitle>
                <CardDescription className="text-xs leading-relaxed">
                  {item.description}
                </CardDescription>
              </CardHeader>

              <CardFooter className="flex items-center justify-between border-t border-[#f1f5f9] pt-3.5">
                <span className="text-base font-extrabold text-[#0f172a]">
                  ₱{item.price}
                </span>

                {qty === 0 ? (
                  <Button
                    variant="lagda"
                    size="sm"
                    onClick={() => addItem(item)}
                    className="rounded-lg px-4"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add
                  </Button>
                ) : (
                  <div className="flex items-center gap-2 rounded-lg bg-[#f1f5f9] p-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-[#0f172a]"
                      onClick={() => updateQuantity(item.id, -1)}
                      aria-label={`Remove one ${item.name}`}
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </Button>
                    <span className="min-w-5 text-center text-sm font-bold text-[#0f172a]">
                      {qty}
                    </span>
                    <Button
                      variant="lagda"
                      size="icon"
                      className="h-7 w-7"
                      onClick={() => updateQuantity(item.id, 1)}
                      aria-label={`Add one ${item.name}`}
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                )}
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
