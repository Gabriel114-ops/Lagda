import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";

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

export function OrdersPage() {
  const { items, orders, totalPrice, updateQuantity, removeItem, placeOrder } =
    useCart();
  const navigate = useNavigate();
  const [recentOrderId, setRecentOrderId] = useState<string | null>(null);

  const handleCheckout = () => {
    const placed = placeOrder();
    if (placed) {
      setRecentOrderId(placed.id);
    }
  };

  return (
    <div className="space-y-5">
      <section className="pt-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-lagda-blue">
          Canteen
        </p>
        <h1 className="mt-1 text-[26px] font-extrabold tracking-tight text-[#0f172a]">
          Your Orders
        </h1>
        <p className="mt-1 text-sm text-[#64748b]">
          Review your current basket and track canteen pickup orders.
        </p>
      </section>

      {recentOrderId && (
        <div className="flex items-center gap-3 rounded-2xl bg-emerald-50 px-4 py-3 text-xs text-emerald-800 ring-1 ring-emerald-200/70">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
          <p>
            Order <strong>{recentOrderId}</strong> has been placed and is now
            being prepared at the canteen.
          </p>
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-base font-bold text-[#0f172a]">
            Current Basket
          </CardTitle>
          <CardDescription className="text-xs">
            Adjust quantities before placing your canteen order.
          </CardDescription>
        </CardHeader>

        <CardContent>
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-lagda-blue-soft text-lagda-blue">
                <ShoppingBag className="h-5 w-5" />
              </div>
              <p className="mt-3 text-sm font-bold text-[#0f172a]">
                Your basket is empty
              </p>
              <p className="mt-1 text-xs text-[#64748b]">
                Add meals, snacks, or drinks from the menu to get started.
              </p>
              <Button
                variant="lagda"
                size="sm"
                className="mt-4"
                onClick={() => navigate("/menu")}
              >
                Browse Menu
              </Button>
            </div>
          ) : (
            <ul className="divide-y divide-[#f1f5f9]">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#0f172a]">
                      {item.name}
                    </p>
                    <p className="text-xs text-[#64748b]">₱{item.price} each</p>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-7 w-7 rounded-lg"
                      onClick={() => updateQuantity(item.id, -1)}
                      aria-label={`Decrease quantity of ${item.name}`}
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </Button>
                    <span className="min-w-5 text-center text-sm font-semibold text-[#0f172a]">
                      {item.quantity}
                    </span>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-7 w-7 rounded-lg"
                      onClick={() => updateQuantity(item.id, 1)}
                      aria-label={`Increase quantity of ${item.name}`}
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 rounded-lg text-[#94a3b8] hover:text-rose-500"
                      onClick={() => removeItem(item.id)}
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </CardContent>

        {items.length > 0 && (
          <CardFooter className="flex flex-col gap-3 border-t border-[#f1f5f9] pt-4">
            <div className="flex w-full items-center justify-between text-sm">
              <span className="text-[#64748b]">Total Amount</span>
              <span className="text-xl font-extrabold text-[#0f172a]">
                ₱{totalPrice}
              </span>
            </div>
            <Button
              variant="lagda"
              size="lg"
              className="w-full"
              onClick={handleCheckout}
            >
              Place Order
            </Button>
          </CardFooter>
        )}
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base font-bold text-[#0f172a]">
            Recent Orders
          </CardTitle>
          <CardDescription className="text-xs">
            Orders placed during this session.
          </CardDescription>
        </CardHeader>

        <CardContent>
          {orders.length === 0 ? (
            <p className="py-5 text-center text-xs text-[#64748b]">
              No orders placed yet.
            </p>
          ) : (
            <div className="space-y-3">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="rounded-xl bg-[#f8fafc] p-3.5 ring-1 ring-[#eef2f6]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#0f172a]">
                      {order.id}
                    </span>
                    <Badge variant="secondary">{order.status}</Badge>
                  </div>
                  <p className="mt-1 text-xs text-[#64748b]">
                    Placed at {order.createdAt} ·{" "}
                    {order.items.reduce((sum, i) => sum + i.quantity, 0)} items
                  </p>
                  <p className="mt-2 text-sm font-bold text-[#0f172a]">
                    Total: ₱{order.total}
                  </p>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
