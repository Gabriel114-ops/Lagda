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
  CardContent,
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
    <div className="space-y-6 pb-20 sm:pb-6">
      <section className="rounded-2xl bg-lagda-navy px-6 py-7 text-white shadow-lg shadow-lagda-navy/15 sm:px-8">
        <p className="text-xs font-medium uppercase tracking-wider text-[#b7c1e6]">
          Lagda Canteen Online Ordering
        </p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
          Good day{user?.idNumber ? `, ${user.idNumber}` : ""}!
        </h1>
        <p className="mt-1 max-w-xl text-sm text-[#c7cde6]">
          Order your meals, snacks, and drinks ahead of time and skip the recess
          line.
        </p>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Menu categories">
          {CATEGORIES.map((category) => (
            <Button
              key={category}
              role="tab"
              aria-selected={selectedCategory === category}
              size="sm"
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className="rounded-full px-4"
            >
              {category}
            </Button>
          ))}
        </div>

        {totalItems > 0 && (
          <Button
            variant="lagda"
            size="sm"
            onClick={() => navigate("/orders")}
            className="hidden gap-2 rounded-full sm:inline-flex"
          >
            <ShoppingBag className="h-4 w-4" />
            View Order ({totalItems}) · ₱{totalPrice}
          </Button>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item) => {
          const qty = getQty(item.id);
          return (
            <Card key={item.id} className="flex flex-col border-border/80 bg-white">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-2">
                  <Badge variant="muted">{item.category}</Badge>
                  <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    {item.prepTime}
                  </span>
                </div>
                <CardTitle className="pt-2 text-base font-bold text-lagda-navy">
                  {item.name}
                </CardTitle>
                <CardDescription className="text-xs leading-relaxed">
                  {item.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="flex-1" />

              <CardFooter className="flex items-center justify-between border-t border-border/60 pt-4">
                <span className="text-lg font-extrabold text-lagda-navy">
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
                  <div className="flex items-center gap-2 rounded-lg bg-lagda-navy/5 p-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-lagda-navy"
                      onClick={() => updateQuantity(item.id, -1)}
                      aria-label={`Remove one ${item.name}`}
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </Button>
                    <span className="min-w-5 text-center text-sm font-bold text-lagda-navy">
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

      {/* Mobile sticky order summary bar */}
      {totalItems > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-20 border-t border-border bg-white/95 p-3 backdrop-blur sm:hidden">
          <Button
            variant="lagda"
            className="h-11 w-full justify-between rounded-xl px-4 text-sm font-semibold"
            onClick={() => navigate("/orders")}
          >
            <span className="inline-flex items-center gap-2">
              <ShoppingBag className="h-4 w-4" />
              {totalItems} {totalItems === 1 ? "item" : "items"}
            </span>
            <span>Review Order · ₱{totalPrice}</span>
          </Button>
        </div>
      )}
    </div>
  );
}
