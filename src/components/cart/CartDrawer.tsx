"use client";

import React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, Truck, X } from "lucide-react";
import { GoldenDustButton } from "@/components/animations/GoldenDustButton";
import { BrandCrestSvg } from "@/components/animations/SpiceBotanicals";
import { DELIVERY_CONFIG } from "@/config/delivery";
import { useCart } from "@/context/CartContext";
import { formatPriceDzd } from "@/lib/validation";

export function CartDrawer() {
  const {
    items,
    totalCount,
    pricedSubtotalDzd,
    hasUnpricedItems,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeItem,
    clearCart,
    openOrderModalForCart,
  } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div
          className="fixed inset-0 z-[80] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="سلة التسوق"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Slide-over Panel */}
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-r border-spice-turmeric/25 bg-spice-dark shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-spice-beige/15 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-spice-turmeric" />
                <h2 className="text-lg font-bold text-spice-cream">
                  سلة التسوق ({totalCount})
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                aria-label="إغلاق سلة التسوق"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-spice-beige/20 text-spice-beige transition hover:border-spice-turmeric hover:text-spice-turmeric"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-spice-turmeric/25 bg-spice-chocolate/50 text-spice-turmeric">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <p className="mt-4 text-base font-bold text-spice-cream">
                    سلتك فارغة حالياً
                  </p>
                  <p className="mt-1.5 text-sm text-spice-beige/80 max-w-xs">
                    أضف تجميعة التوابل الرمضانية أو التوابل التي تفضلها للبدء في
                    الطلب.
                  </p>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3.5 rounded-2xl border border-spice-beige/15 bg-spice-chocolate/45 p-3.5"
                  >
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-spice-turmeric/25 bg-spice-dark flex items-center justify-center">
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt={item.nameAr}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      ) : (
                        <BrandCrestSvg className="h-10 w-10" />
                      )}
                    </div>

                    <div className="flex flex-1 flex-col justify-between min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="truncate text-sm font-bold text-spice-cream">
                          {item.nameAr}
                        </h3>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          aria-label={`حذف ${item.nameAr}`}
                          className="text-spice-beige/60 transition hover:text-red-400"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-1 text-xs font-semibold text-spice-turmeric">
                        {item.unitPriceDzd !== null
                          ? `${formatPriceDzd(item.unitPriceDzd)} للوحدة`
                          : "السعر يُحدد عند التأكيد"}
                      </div>

                      <div className="mt-2 flex items-center justify-between">
                        <div className="inline-flex items-center gap-2 rounded-full border border-spice-beige/20 bg-spice-dark px-2 py-0.5">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            aria-label="تقليل الكمية"
                            className="p-1 text-spice-cream hover:text-spice-turmeric"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-[20px] text-center text-xs font-bold text-spice-cream">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            aria-label="زيادة الكمية"
                            className="p-1 text-spice-cream hover:text-spice-turmeric"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        {item.unitPriceDzd !== null && (
                          <span className="text-sm font-bold text-spice-cream">
                            {formatPriceDzd(item.unitPriceDzd * item.quantity)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-spice-beige/15 bg-spice-chocolate/40 p-5 space-y-4">
                <div className="flex items-center gap-2 rounded-xl border border-spice-olive/35 bg-spice-olive/15 px-3 py-2 text-xs text-spice-cream">
                  <Truck className="h-4 w-4 shrink-0 text-spice-turmeric" />
                  <span>{DELIVERY_CONFIG.noticeAr}</span>
                </div>

                <div className="space-y-1.5 text-sm">
                  <div className="flex items-center justify-between text-spice-beige">
                    <span>المجموع الفرعي:</span>
                    <span className="text-base font-extrabold text-spice-turmeric">
                      {pricedSubtotalDzd > 0
                        ? formatPriceDzd(pricedSubtotalDzd)
                        : "يُحدد عند التأكيد"}
                    </span>
                  </div>
                  {hasUnpricedItems && (
                    <p className="text-xs text-spice-beige/75">
                      * تتضمن السلة منتجات يُحدد سعرها عند تأكيد الطلب.
                    </p>
                  )}
                </div>

                <div className="flex gap-2.5">
                  <GoldenDustButton
                    type="button"
                    variant="primary"
                    onClick={openOrderModalForCart}
                    className="flex-1 py-3.5"
                  >
                    <span>إتمام الطلب الآن</span>
                  </GoldenDustButton>

                  <button
                    type="button"
                    onClick={clearCart}
                    className="rounded-full border border-spice-beige/25 px-4 py-3 text-xs font-medium text-spice-beige transition hover:border-red-400/50 hover:text-red-300"
                  >
                    إفراغ
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
