"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  ReactNode,
} from "react";
import { PRODUCTS, Product } from "./products";

export interface CartItem {
  productId: string;
  size: string;
  qty: number;
}

export interface CartItemDetail extends CartItem {
  product: Product;
  subtotal: number;
}

export interface OrderCustomer {
  name: string;
  phone: string;
  email: string;
  address: string;
  notes?: string;
}

export interface Order {
  id: string;
  date: string;
  items: { name: string; size: string; qty: number; price: number; slug: string }[];
  subtotal: number;
  shipping: number;
  promoApplied: boolean;
  total: number;
  customer: OrderCustomer;
  status: "LUNAS";
}

interface CartContextValue {
  items: CartItem[];
  detailed: CartItemDetail[];
  count: number;
  subtotal: number;
  shipping: number;
  promoApplied: boolean;
  total: number;
  addItem: (productId: string, size: string, qty?: number) => void;
  removeItem: (productId: string, size: string) => void;
  updateQty: (productId: string, size: string, qty: number) => void;
  clearCart: () => void;
  applyPromo: (code: string) => { ok: boolean; message: string };
  removePromo: () => void;
  placeOrder: (customer: OrderCustomer) => Order | null;
  lastOrder: Order | null;
}

const CartContext = createContext<CartContextValue | null>(null);

const LS_CART = "ntapzup_cart_v1";
const LS_SHIPPING = "ntapzup_shipping_v1";
const LS_PROMO = "ntapzup_promo_v1";
const LS_ORDER = "ntapzup_order_v1";
const PROMO_CODE = "NTAPZUP";

function randomShipping(): number {
  // Rp 5.000 - Rp 12.000, kelipatan 500
  const steps = (12000 - 5000) / 500; // 14 langkah
  return 5000 + Math.floor(Math.random() * (steps + 1)) * 500;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [shipping, setShipping] = useState<number | null>(null);
  const [promoApplied, setPromoApplied] = useState(false);
  const [lastOrder, setLastOrder] = useState<Order | null>(null);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate dari localStorage
  useEffect(() => {
    try {
      const rawCart = localStorage.getItem(LS_CART);
      if (rawCart) {
        const parsed = JSON.parse(rawCart);
        // filter item yang produknya masih ada
        const valid = parsed.filter((i: CartItem) =>
          PRODUCTS.some((p) => p.id === i.productId)
        );
        setItems(valid);
      }
      const rawShip = localStorage.getItem(LS_SHIPPING);
      if (rawShip) setShipping(JSON.parse(rawShip));
      const rawPromo = localStorage.getItem(LS_PROMO);
      if (rawPromo) setPromoApplied(JSON.parse(rawPromo));
      const rawOrder = localStorage.getItem(LS_ORDER);
      if (rawOrder) setLastOrder(JSON.parse(rawOrder));
    } catch {
      // ignore
    }
    setHydrated(true);
  }, []);

  // Persist
  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(LS_CART, JSON.stringify(items));
  }, [items, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    if (shipping !== null) {
      localStorage.setItem(LS_SHIPPING, JSON.stringify(shipping));
    } else {
      localStorage.removeItem(LS_SHIPPING);
    }
  }, [shipping, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(LS_PROMO, JSON.stringify(promoApplied));
  }, [promoApplied, hydrated]);

  // Generate ongkir baru saat cart berisi item & belum ada ongkir
  useEffect(() => {
    if (hydrated && items.length > 0 && shipping === null) {
      setShipping(randomShipping());
    }
    if (hydrated && items.length === 0 && shipping !== null) {
      setShipping(null);
    }
  }, [items, hydrated, shipping]);

  const detailed: CartItemDetail[] = items.flatMap((i) => {
    const product = PRODUCTS.find((p) => p.id === i.productId);
    if (!product) return [];
    return [{ ...i, product, subtotal: product.price * i.qty }];
  });

  const subtotal = detailed.reduce((s, i) => s + i.subtotal, 0);
  const effectiveShipping = shipping ?? 0;
  const count = items.reduce((s, i) => s + i.qty, 0);
  const total =
    subtotal + (promoApplied ? 0 : items.length > 0 ? effectiveShipping : 0);

  const addItem = useCallback(
    (productId: string, size: string, qty: number = 1) => {
      setItems((prev) => {
        const idx = prev.findIndex(
          (i) => i.productId === productId && i.size === size
        );
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = { ...next[idx], qty: next[idx].qty + qty };
          return next;
        }
        return [...prev, { productId, size, qty }];
      });
    },
    []
  );

  const removeItem = useCallback((productId: string, size: string) => {
    setItems((prev) =>
      prev.filter((i) => !(i.productId === productId && i.size === size))
    );
  }, []);

  const updateQty = useCallback(
    (productId: string, size: string, qty: number) => {
      if (qty <= 0) {
        removeItem(productId, size);
        return;
      }
      setItems((prev) =>
        prev.map((i) =>
          i.productId === productId && i.size === size ? { ...i, qty } : i
        )
      );
    },
    [removeItem]
  );

  const clearCart = useCallback(() => {
    setItems([]);
    setShipping(null);
    setPromoApplied(false);
    localStorage.removeItem(LS_CART);
    localStorage.removeItem(LS_SHIPPING);
    localStorage.removeItem(LS_PROMO);
  }, []);

  const applyPromo = useCallback((code: string) => {
    const normalized = code.trim().toUpperCase();
    if (normalized === PROMO_CODE) {
      setPromoApplied(true);
      return {
        ok: true,
        message: "Kode promo valid! Ongkir kamu GRATIS 🎉",
      };
    }
    return { ok: false, message: "Kode promo tidak valid. Coba lagi." };
  }, []);

  const removePromo = useCallback(() => setPromoApplied(false), []);

  const placeOrder = useCallback(
    (customer: OrderCustomer): Order | null => {
      if (items.length === 0) return null;
      const now = new Date();
      const stamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
      const rand = Math.random().toString(36).substring(2, 8).toUpperCase();
      const order: Order = {
        id: `NTZ-${stamp}-${rand}`,
        date: now.toISOString(),
        items: detailed.map((i) => ({
          name: i.product.name,
          size: i.size,
          qty: i.qty,
          price: i.product.price,
          slug: i.product.slug,
        })),
        subtotal,
        shipping: promoApplied ? 0 : effectiveShipping,
        promoApplied,
        total,
        customer,
        status: "LUNAS",
      };
      localStorage.setItem(LS_ORDER, JSON.stringify(order));
      setLastOrder(order);
      clearCart();
      return order;
    },
    [items, detailed, subtotal, effectiveShipping, promoApplied, total, clearCart]
  );

  return (
    <CartContext.Provider
      value={{
        items,
        detailed,
        count,
        subtotal,
        shipping: items.length > 0 ? (promoApplied ? 0 : effectiveShipping) : 0,
        promoApplied,
        total,
        addItem,
        removeItem,
        updateQty,
        clearCart,
        applyPromo,
        removePromo,
        placeOrder,
        lastOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart harus dipakai di dalam CartProvider");
  return ctx;
}
