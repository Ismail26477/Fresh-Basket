import React, { createContext, useContext, useState, useCallback } from "react";
import { Vegetable } from "@/data/vegetables";

export interface CartItem {
  vegetable: Vegetable;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (veg: Vegetable, qty?: number) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, qty: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalAmount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);

  const addToCart = useCallback((veg: Vegetable, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.vegetable.id === veg.id);
      if (existing) {
        return prev.map((i) =>
          i.vegetable.id === veg.id ? { ...i, quantity: i.quantity + qty } : i
        );
      }
      return [...prev, { vegetable: veg, quantity: qty }];
    });
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setItems((prev) => prev.filter((i) => i.vegetable.id !== id));
  }, []);

  const updateQuantity = useCallback((id: string, qty: number) => {
    if (qty <= 0) {
      setItems((prev) => prev.filter((i) => i.vegetable.id !== id));
    } else {
      setItems((prev) =>
        prev.map((i) => (i.vegetable.id === id ? { ...i, quantity: qty } : i))
      );
    }
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalAmount = items.reduce((sum, i) => {
    const price = i.vegetable.discount
      ? i.vegetable.price * (1 - i.vegetable.discount / 100)
      : i.vegetable.price;
    return sum + price * i.quantity;
  }, 0);

  return (
    <CartContext.Provider
      value={{ items, addToCart, removeFromCart, updateQuantity, clearCart, totalItems, totalAmount }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};
