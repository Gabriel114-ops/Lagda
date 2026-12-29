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
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-lagda-navy">
          Your Orders
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Review your current basket and track canteen pickup orders.
        </p>
      </div>

      {recentOrderId && (
        <div className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
          <p>
            Order <strong>{recentOrderId}</strong> has been placed and is now
            being prepared at the canteen.
          </p>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="bg-white lg:col-span-3">
          <CardHeader>
            <CardTitle className="text-lg font-bold text-lagda-navy">
              Current Basket
            </CardTitle>
            <CardDescription>
              Adjust quantities before placing your canteen order.
            </CardDescription>
          </CardHeader>

          <CardContent>
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
                  <ShoppingBag className="h-6 w-6" />
                </div>
                <p className="mt-3 text-sm font-medium text-lagda-navy">
                  Your basket is empty
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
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
              <ul className="divide-y divide-border/70">
                {items.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-lagda-navy">
                        {item.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        ₱{item.price} each
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() => updateQuantity(item.id, -1)}
                        aria-label={`Decrease quantity of ${item.name}`}
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </Button>
                      <span className="min-w-5 text-center text-sm font-semibold text-lagda-navy">
                        {item.quantity}
                      </span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() => updateQuantity(item.id, 1)}
                        aria-label={`Increase quantity of ${item.name}`}
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 text-muted-foreground hover:text-destructive"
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
            <CardFooter className="flex flex-col gap-3 border-t border-border/70 pt-4">
              <div className="flex w-full items-center justify-between text-sm">
                <span className="text-muted-foreground">Total Amount</span>
                <span className="text-xl font-extrabold text-lagda-navy">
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

        <Card className="bg-white lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg font-bold text-lagda-navy">
              Recent Orders
            </CardTitle>
            <CardDescription>
              Orders placed during this session.
            </CardDescription>
          </CardHeader>

          <CardContent>
            {orders.length === 0 ? (
              <p className="py-6 text-center text-xs text-muted-foreground">
                No orders placed yet.
              </p>
            ) : (
              <div className="space-y-3">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="rounded-xl border border-border/80 bg-[#f9fafc] p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-lagda-navy">
                        {order.id}
                      </span>
                      <Badge variant="secondary">{order.status}</Badge>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Placed at {order.createdAt} ·{" "}
                      {order.items.reduce((sum, i) => sum + i.quantity, 0)} items
                    </p>
                    <p className="mt-2 text-sm font-bold text-lagda-navy">
                      Total: ₱{order.total}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
