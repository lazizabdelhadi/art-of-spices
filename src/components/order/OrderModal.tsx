"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, X } from "lucide-react";
import { OrderForm } from "@/components/order/OrderForm";
import { useCart } from "@/context/CartContext";

export function OrderModal() {
  const { isOrderModalOpen, closeOrderModal, orderPreset } = useCart();

  return (
    <AnimatePresence>
      {isOrderModalOpen && (
        <div
          className="fixed inset-0 z-[85] flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="نموذج إتمام الطلب"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeOrderModal}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 18 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="relative z-10 my-auto w-full max-w-2xl overflow-hidden rounded-[2rem] border border-spice-turmeric/40 bg-spice-dark shadow-[0_28px_90px_-15px_rgba(0,0,0,0.8)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-spice-beige/15 bg-spice-chocolate/70 px-5 py-4 sm:px-7">
              <div className="flex items-center gap-2.5">
                <Sparkles className="h-5 w-5 text-spice-turmeric" />
                <div>
                  <h2 className="text-lg sm:text-xl font-extrabold text-spice-cream">
                    نموذج الطلب السريع
                  </h2>
                  <p className="text-xs text-spice-beige">
                    ART OF SPICES — التوصيل داخل ولاية سيدي بلعباس
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeOrderModal}
                aria-label="إغلاق نافذة الطلب"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-spice-beige/25 text-spice-cream transition hover:border-spice-turmeric hover:text-spice-turmeric"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="max-h-[82vh] overflow-y-auto p-5 sm:p-7">
              <OrderForm preset={orderPreset} />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
