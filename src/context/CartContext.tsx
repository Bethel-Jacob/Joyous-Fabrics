import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { CartItem } from "../types";
import { products } from "../data/products";

interface Ctx {
  items: CartItem[]; count: number; total: number;
  add: (i: CartItem) => void; setQty: (id: string, size: string | undefined, qty: number) => void; remove: (id: string, size?: string) => void;
}
const CartContext = createContext<Ctx | null>(null);
const KEY = "everyday-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; }
  });
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(items)); } catch {} }, [items]);

  const same = (a: CartItem, id: string, size?: string) => a.productId === id && a.size === size;
  const value = useMemo<Ctx>(() => ({
    items,
    count: items.reduce((s, i) => s + i.qty, 0),
    total: items.reduce((s, i) => s + i.qty * (products.find(p => p.id === i.productId)?.price ?? 0), 0),
    add: (n) => setItems(c => c.some(i => same(i, n.productId, n.size))
      ? c.map(i => same(i, n.productId, n.size) ? { ...i, qty: i.qty + n.qty } : i) : [...c, n]),
    setQty: (id, size, qty) => setItems(c => c.map(i => same(i, id, size) ? { ...i, qty: Math.max(1, qty) } : i)),
    remove: (id, size) => setItems(c => c.filter(i => !same(i, id, size))),
  }), [items]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export const useCart = () => {
  const c = useContext(CartContext);
  if (!c) throw new Error("useCart must be used inside CartProvider");
  return c;
};
