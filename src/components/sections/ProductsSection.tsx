"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Check, ShoppingBag, Sparkles } from "lucide-react";
import { BrandCrestSvg } from "@/components/animations/SpiceBotanicals";
import { PRODUCT_CATEGORIES, PRODUCTS } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { formatPriceDzd } from "@/lib/validation";
import { ProductCategory, ProductItem } from "@/types/store";

function ProductCard({ product, index }: { product: ProductItem; index: number }) {
  const { addItem, openOrderModalForProduct, lastAddedId } = useCart();
  const isAdded = lastAddedId === product.id;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.35) }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-spice-beige/15 bg-gradient-to-b from-spice-chocolate/75 to-spice-dark shadow-card-dark transition-all duration-300 hover:border-spice-turmeric/50 hover:-translate-y-1.5"
    >
      {/* Product Visual */}
      <div className="relative aspect-[4/3.2] w-full overflow-hidden bg-spice-chocolate/60">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.nameAr}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          /* Authentic ART OF SPICES branded botanical card when individual photo isn't supplied yet */
          <div
            className="relative flex h-full w-full flex-col items-center justify-center p-6 transition-transform duration-700 group-hover:scale-105"
            style={{
              background: `radial-gradient(circle at 50% 42%, ${product.accentColor}30 0%, #382015 58%, #24140E 100%)`,
            }}
          >
            <div
              className="h-24 w-24 rounded-full border border-spice-turmeric/35 flex items-center justify-center shadow-inner"
              style={{
                background: `radial-gradient(circle, ${product.accentColor}45 0%, rgba(36,20,14,0.85) 72%)`,
              }}
            >
              <BrandCrestSvg className="h-14 w-14 opacity-95" />
            </div>
            <span className="mt-3 font-display text-xs tracking-[0.22em] text-spice-beige/80 uppercase">
              {product.nameEn}
            </span>
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-spice-dark/75 via-transparent to-transparent" />

        {product.badge && (
          <span className="absolute top-3 right-3 rounded-full bg-spice-saffron px-3 py-1 text-xs font-bold text-spice-dark shadow">
            {product.badge}
          </span>
        )}

        <span className="absolute bottom-3 right-3 rounded-full border border-spice-beige/20 bg-spice-dark/75 px-3 py-1 text-[11px] text-spice-beige backdrop-blur-sm">
          {product.category}
        </span>
      </div>

      {/* Product Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg sm:text-xl font-bold text-spice-cream group-hover:text-spice-turmeric transition-colors">
            {product.nameAr}
          </h3>
        </div>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-spice-beige/85 font-tajawal">
          {product.shortDescription}
        </p>

        {/* Price Row */}
        <div className="mt-5 flex items-baseline justify-between border-t border-spice-beige/10 pt-4">
          <div>
            {product.priceDzd !== null ? (
              <div className="flex items-baseline gap-2.5">
                <span className="text-xl font-extrabold text-spice-turmeric">
                  {formatPriceDzd(product.priceDzd)}
                </span>
                {product.originalPriceDzd && (
                  <span className="text-xs text-spice-beige/55 line-through">
                    {formatPriceDzd(product.originalPriceDzd)}
                  </span>
                )}
              </div>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-spice-beige/25 bg-spice-chocolate/60 px-3 py-1 text-xs font-medium text-spice-beige">
                السعر: يُحدد عند التأكيد
              </span>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-4 flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => addItem(product, 1)}
            className={`flex-1 inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-spice-turmeric ${
              isAdded
                ? "bg-spice-olive text-spice-cream"
                : "bg-gradient-to-l from-spice-saffron to-spice-turmeric text-spice-dark hover:brightness-110"
            }`}
          >
            {isAdded ? (
              <>
                <Check className="h-4 w-4" />
                <span>أُضيف للسلة</span>
              </>
            ) : (
              <>
                <ShoppingBag className="h-4 w-4" />
                <span>أضف إلى السلة</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => openOrderModalForProduct(product, 1)}
            className="rounded-full border border-spice-turmeric/40 bg-spice-chocolate/70 px-4 py-2.5 text-xs sm:text-sm font-semibold text-spice-cream transition hover:border-spice-turmeric hover:text-spice-turmeric focus:outline-none focus-visible:ring-2 focus-visible:ring-spice-turmeric"
          >
            اطلب الآن
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export function ProductsSection() {
  const [selectedCategory, setSelectedCategory] = useState<"all" | ProductCategory>("all");

  const filteredProducts = useMemo(() => {
    if (selectedCategory === "all") {
      return PRODUCTS;
    }
    return PRODUCTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="products"
      className="relative bg-spice-dark py-20 sm:py-28 border-t border-spice-beige/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-spice-turmeric">
            <Sparkles className="h-4 w-4" />
            <span>تشكيلة مختارة بعناية</span>
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-spice-cream">
            منتجاتنا من التوابل والأعشاب
          </h2>
          <p className="mt-3 text-sm sm:text-base text-spice-beige/90 font-tajawal">
            تصفحوا التوابل الأساسية، الأعشاب الطبيعية، والخلطات الشرقية الأصيلة.
            يمكنكم إضافة المنتجات إلى السلة أو إرسال طلبكم مباشرة.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="تصنيفات المنتجات"
          className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
        >
          {PRODUCT_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat.id)}
                className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-spice-turmeric ${
                  active
                    ? "text-spice-dark"
                    : "border border-spice-beige/20 bg-spice-chocolate/45 text-spice-beige hover:border-spice-turmeric/40 hover:text-spice-cream"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeCategoryPill"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-l from-spice-saffron to-spice-turmeric"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
