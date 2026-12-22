"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { RAMADAN_BUNDLE } from "@/data/products";
import { CartItem, ProductItem } from "@/types/store";

export type OrderModalPreset =
  | { mode: "cart" }
  | {
      mode: "single";
      productId: string;
      productName: string;
      unitPriceDzd: number | null;
      quantity: number;
    };

interface CartContextValue {
  items: CartItem[];
  totalCount: number;
  pricedSubtotalDzd: number;
  hasUnpricedItems: boolean;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isOrderModalOpen: boolean;
  orderPreset: OrderModalPreset;
  lastAddedId: string | null;
  addItem: (product: ProductItem, quantity?: number) => void;
  addRamadanBundle: (quantity?: number) => void;
  updateQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  openOrderModalForRamadan: (quantity?: number) => void;
  openOrderModalForProduct: (product: ProductItem, quantity?: number) => void;
  openOrderModalForCart: () => void;
  closeOrderModal: () => void;
}

const STORAGE_KEY = "art_of_spices_cart_v1";

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [lastAddedId, setLastAddedId] = useState<string | null>(null);
  const [orderPreset, setOrderPreset] = useState<OrderModalPreset>({
    mode: "single",
    productId: RAMADAN_BUNDLE.id,
    productName: RAMADAN_BUNDLE.nameAr,
    unitPriceDzd: RAMADAN_BUNDLE.priceDzd,
    quantity: 1,
  });

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as CartItem[];
        if (Array.isArray(parsed)) {
          setItems(parsed);
        }
      }
    } catch {
      // Ignore storage read errors
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage write errors
    }
  }, [items, isHydrated]);

  const pulseAdded = useCallback((id: string) => {
    setLastAddedId(id);
    window.setTimeout(() => {
      setLastAddedId((current) => (current === id ? null : current));
    }, 1200);
  }, []);

  const addItem = useCallback(
    (product: ProductItem, quantity = 1) => {
      const qty = Math.max(1, Math.floor(quantity));
      setItems((prev) => {
        const existing = prev.find((i) => i.id === product.id);
        if (existing) {
          return prev.map((i) =>
            i.id === product.id ? { ...i, quantity: i.quantity + qty } : i
          );
        }
        return [
          ...prev,
          {
            id: product.id,
            nameAr: product.nameAr,
            nameEn: product.nameEn,
            unitPriceDzd: product.priceDzd,
            quantity: qty,
            image: product.image,
            isBundle: product.id === RAMADAN_BUNDLE.id,
          },
        ];
      });
      pulseAdded(product.id);
    },
    [pulseAdded]
  );

  const addRamadanBundle = useCallback(
    (quantity = 1) => {
      const qty = Math.max(1, Math.floor(quantity));
      setItems((prev) => {
        const existing = prev.find((i) => i.id === RAMADAN_BUNDLE.id);
        if (existing) {
          return prev.map((i) =>
            i.id === RAMADAN_BUNDLE.id ? { ...i, quantity: i.quantity + qty } : i
          );
        }
        return [
          ...prev,
          {
            id: RAMADAN_BUNDLE.id,
            nameAr: RAMADAN_BUNDLE.nameAr,
            nameEn: RAMADAN_BUNDLE.nameEn,
            unitPriceDzd: RAMADAN_BUNDLE.priceDzd,
            quantity: qty,
            image: RAMADAN_BUNDLE.images[0].src,
            isBundle: true,
          },
        ];
      });
      pulseAdded(RAMADAN_BUNDLE.id);
    },
    [pulseAdded]
  );

  const updateQuantity = useCallback((id: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => i.id !== id));
      return;
    }
    setItems((prev) =>
      prev.map((i) =>
        i.id === id ? { ...i, quantity: Math.min(50, Math.floor(quantity)) } : i
      )
    );
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const openOrderModalForRamadan = useCallback((quantity = 1) => {
    setOrderPreset({
      mode: "single",
      productId: RAMADAN_BUNDLE.id,
      productName: RAMADAN_BUNDLE.nameAr,
      unitPriceDzd: RAMADAN_BUNDLE.priceDzd,
      quantity: Math.max(1, Math.floor(quantity)),
    });
    setIsCartOpen(false);
    setIsOrderModalOpen(true);
  }, []);

  const openOrderModalForProduct = useCallback(
    (product: ProductItem, quantity = 1) => {
      setOrderPreset({
        mode: "single",
        productId: product.id,
        productName: product.nameAr,
        unitPriceDzd: product.priceDzd,
        quantity: Math.max(1, Math.floor(quantity)),
      });
      setIsCartOpen(false);
      setIsOrderModalOpen(true);
    },
    []
  );

  const openOrderModalForCart = useCallback(() => {
    setOrderPreset({ mode: "cart" });
    setIsCartOpen(false);
    setIsOrderModalOpen(true);
  }, []);

  const closeOrderModal = useCallback(() => {
    setIsOrderModalOpen(false);
  }, []);

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const pricedSubtotalDzd = useMemo(
    () =>
      items.reduce(
        (sum, item) =>
          item.unitPriceDzd !== null ? sum + item.unitPriceDzd * item.quantity : sum,
        0
      ),
    [items]
  );

  const hasUnpricedItems = useMemo(
    () => items.some((item) => item.unitPriceDzd === null),
    [items]
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      totalCount,
      pricedSubtotalDzd,
      hasUnpricedItems,
      isCartOpen,
      setIsCartOpen,
      isOrderModalOpen,
      orderPreset,
      lastAddedId,
      addItem,
      addRamadanBundle,
      updateQuantity,
      removeItem,
      clearCart,
      openOrderModalForRamadan,
      openOrderModalForProduct,
      openOrderModalForCart,
      closeOrderModal,
    }),
    [
      items,
      totalCount,
      pricedSubtotalDzd,
      hasUnpricedItems,
      isCartOpen,
      isOrderModalOpen,
      orderPreset,
      lastAddedId,
      addItem,
      addRamadanBundle,
      updateQuantity,
      removeItem,
      clearCart,
      openOrderModalForRamadan,
      openOrderModalForProduct,
      openOrderModalForCart,
      closeOrderModal,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
