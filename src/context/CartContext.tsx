import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { MenuItem } from "@/data/menu";

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface PlacedOrder {
  id: string;
  items: CartItem[];
  total: number;
  createdAt: string;
  status: "Preparing" | "Ready for Pickup";
}

interface CartContextValue {
  items: CartItem[];
  orders: PlacedOrder[];
  totalItems: number;
  totalPrice: number;
  addItem: (item: MenuItem) => void;
  updateQuantity: (id: string, delta: number) => void;
  removeItem: (id: string) => void;
  placeOrder: () => PlacedOrder | null;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<PlacedOrder[]>([]);

  const addItem = (item: MenuItem) => {
    setItems((prev) => {
      const existing = prev.find((entry) => entry.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.id === item.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((entry) =>
          entry.id === id
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((entry) => entry.id !== id));
  };

  const totalItems = useMemo(
    () => items.reduce((sum, entry) => sum + entry.quantity, 0),
    [items]
  );

  const totalPrice = useMemo(
    () => items.reduce((sum, entry) => sum + entry.price * entry.quantity, 0),
    [items]
  );

  const placeOrder = (): PlacedOrder | null => {
    if (items.length === 0) return null;
    const order: PlacedOrder = {
      id: `LGD-${String(1001 + orders.length)}`,
      items: [...items],
      total: totalPrice,
      createdAt: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      status: "Preparing",
    };
    setOrders((prev) => [order, ...prev]);
    setItems([]);
    return order;
  };

  return (
    <CartContext.Provider
      value={{
        items,
        orders,
        totalItems,
        totalPrice,
        addItem,
        updateQuantity,
        removeItem,
        placeOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
