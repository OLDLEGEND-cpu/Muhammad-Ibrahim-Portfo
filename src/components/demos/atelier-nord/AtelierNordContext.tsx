"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { AtelierProduct } from "@/data/atelier-nord-data";

export interface AtelierCartItem {
  key: string;
  product: AtelierProduct;
  finishName: string;
  finishHex: string;
  quantity: number;
}

interface AtelierNordContextValue {
  items: AtelierCartItem[];
  bagOpen: boolean;
  setBagOpen: (open: boolean) => void;
  addItem: (product: AtelierProduct, finishIndex?: number, qty?: number) => void;
  updateQuantity: (key: string, delta: number) => void;
  removeItem: (key: string) => void;
  clearBag: () => void;
  totalItems: number;
  subtotal: number;
}

const AtelierNordContext = createContext<AtelierNordContextValue | null>(null);

const STORAGE_KEY = "atelier_nord_demo_bag_v1";

export function AtelierNordProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<AtelierCartItem[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as AtelierCartItem[];
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {
      // Ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage errors
    }
  }, [items, hydrated]);

  function addItem(product: AtelierProduct, finishIndex = 0, qty = 1) {
    const finish = product.finishes[finishIndex] ?? product.finishes[0];
    const key = `${product.id}-${finish.name}`;

    setItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + qty } : i
        );
      }
      return [
        ...prev,
        {
          key,
          product,
          finishName: finish.name,
          finishHex: finish.hex,
          quantity: qty,
        },
      ];
    });
    setBagOpen(true);
  }

  function updateQuantity(key: string, delta: number) {
    setItems((prev) =>
      prev
        .map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + delta } : i
        )
        .filter((i) => i.quantity > 0)
    );
  }

  function removeItem(key: string) {
    setItems((prev) => prev.filter((i) => i.key !== key));
  }

  function clearBag() {
    setItems([]);
  }

  const totalItems = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
    [items]
  );

  return (
    <AtelierNordContext.Provider
      value={{
        items,
        bagOpen,
        setBagOpen,
        addItem,
        updateQuantity,
        removeItem,
        clearBag,
        totalItems,
        subtotal,
      }}
    >
      {children}
    </AtelierNordContext.Provider>
  );
}

export function useAtelierNordBag() {
  const ctx = useContext(AtelierNordContext);
  if (!ctx) {
    throw new Error("useAtelierNordBag must be used inside AtelierNordProvider");
  }
  return ctx;
}
