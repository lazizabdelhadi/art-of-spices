"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Loader2,
  MapPin,
  Minus,
  Plus,
  Send,
  Truck,
} from "lucide-react";
import { GoldenDustButton } from "@/components/animations/GoldenDustButton";
import {
  calculateOrderTotals,
  DELIVERY_CONFIG,
  SIDI_BEL_ABBES_MUNICIPALITIES,
} from "@/config/delivery";
import { SITE_CONFIG } from "@/config/site";
import { OrderModalPreset, useCart } from "@/context/CartContext";
import { PRODUCTS, RAMADAN_BUNDLE } from "@/data/products";
import { formatPriceDzd, validateOrderInput } from "@/lib/validation";
import { OrderFormInput, OrderSubmissionResponse } from "@/types/store";

interface OrderFormProps {
  preset?: OrderModalPreset;
  onSuccess?: () => void;
}

function createRequestId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `req_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export function OrderForm({ preset, onSuccess }: OrderFormProps) {
  const { items: cartItems, clearCart } = useCart();

  const isCartMode = preset?.mode === "cart" && cartItems.length > 0;

  const selectableProducts = useMemo(() => {
    const others = PRODUCTS.filter((p) => p.id !== RAMADAN_BUNDLE.id);
    return [
      {
        id: RAMADAN_BUNDLE.id,
        nameAr: RAMADAN_BUNDLE.nameAr,
        priceDzd: RAMADAN_BUNDLE.priceDzd as number | null,
      },
      ...others.map((p) => ({
        id: p.id,
        nameAr: p.nameAr,
        priceDzd: p.priceDzd,
      })),
    ];
  }, []);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [municipality, setMunicipality] = useState("");
  const [address, setAddress] = useState("");
  const [selectedProductId, setSelectedProductId] = useState(
    preset?.mode === "single" ? preset.productId : RAMADAN_BUNDLE.id
  );
  const [quantity, setQuantity] = useState(
    preset?.mode === "single" ? preset.quantity : 1
  );
  const [notes, setNotes] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [clientRequestId, setClientRequestId] = useState(createRequestId);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] =
    useState<OrderSubmissionResponse | null>(null);

  useEffect(() => {
    if (preset?.mode === "single") {
      setSelectedProductId(preset.productId);
      setQuantity(preset.quantity);
      setSubmitResult(null);
      setClientRequestId(createRequestId());
    }
  }, [preset]);

  const activeProduct = useMemo(
    () =>
      selectableProducts.find((p) => p.id === selectedProductId) ||
      selectableProducts[0],
    [selectableProducts, selectedProductId]
  );

  // Compute live subtotal + delivery + total
  const pricingSummary = useMemo(() => {
    if (isCartMode) {
      let hasUnpriced = false;
      let pricedSubtotal = 0;
      for (const item of cartItems) {
        if (item.unitPriceDzd === null) {
          hasUnpriced = true;
        } else {
          pricedSubtotal += item.unitPriceDzd * item.quantity;
        }
      }
      const deliveryFeeDzd =
        DELIVERY_CONFIG.municipalityFees[
          municipality as keyof typeof DELIVERY_CONFIG.municipalityFees
        ] ?? DELIVERY_CONFIG.defaultFeeDzd;

      return {
        subtotalDzd: hasUnpriced && pricedSubtotal === 0 ? null : pricedSubtotal,
        deliveryFeeDzd,
        totalDzd:
          hasUnpriced && pricedSubtotal === 0
            ? null
            : deliveryFeeDzd !== null
              ? pricedSubtotal + deliveryFeeDzd
              : pricedSubtotal,
        hasUnpricedItems: hasUnpriced,
      };
    }

    return calculateOrderTotals(
      activeProduct.priceDzd,
      quantity,
      municipality
    );
  }, [isCartMode, cartItems, municipality, activeProduct, quantity]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const totalCartQty = cartItems.reduce((sum, i) => sum + i.quantity, 0);
    const productSummary = isCartMode
      ? cartItems.map((i) => `${i.nameAr} × ${i.quantity}`).join(" + ")
      : activeProduct.nameAr;

    const payload: OrderFormInput = {
      fullName,
      phone,
      wilaya: SITE_CONFIG.wilayaFixed,
      municipality,
      address,
      productId: isCartMode ? "cart-order" : activeProduct.id,
      productName: productSummary,
      quantity: isCartMode ? totalCartQty : quantity,
      notes,
      items: isCartMode
        ? cartItems.map((i) => ({
            id: i.id,
            nameAr: i.nameAr,
            quantity: i.quantity,
            unitPriceDzd: i.unitPriceDzd,
          }))
        : undefined,
      website: honeypot,
      clientRequestId,
    };

    const validation = validateOrderInput(payload);
    if (!validation.valid) {
      setFieldErrors(validation.errors);
      return;
    }

    setFieldErrors({});
    setSubmitResult(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as OrderSubmissionResponse;
      setSubmitResult(data);

      if (data.ok) {
        if (isCartMode) {
          clearCart();
        }
        setClientRequestId(createRequestId());
        onSuccess?.();
      } else if (data.details) {
        setFieldErrors(data.details);
      }
    } catch {
      setSubmitResult({
        ok: false,
        configured: false,
        message: "تعذر الاتصال بالخادم. يرجى التحقق من الاتصال والمحاولة مجدداً.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitResult?.ok) {
    return (
      <div className="rounded-3xl border border-spice-olive/50 bg-spice-olive/15 p-6 sm:p-8 text-center space-y-4">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-spice-olive/30 text-spice-turmeric">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <h3 className="text-2xl font-extrabold text-spice-cream">
          تم تسجيل طلبك بنجاح!
        </h3>
        <p className="text-sm sm:text-base text-spice-beige">
          {submitResult.message}
        </p>
        {submitResult.orderId && (
          <div className="inline-block rounded-2xl border border-spice-turmeric/40 bg-spice-dark px-5 py-3">
            <span className="block text-xs text-spice-beige">رقم الطلب المرجعي</span>
            <span
              dir="ltr"
              className="mt-1 block text-lg font-bold tracking-wider text-spice-turmeric"
            >
              {submitResult.orderId}
            </span>
          </div>
        )}
        <div className="pt-2">
          <button
            type="button"
            onClick={() => {
              setSubmitResult(null);
              setClientRequestId(createRequestId());
            }}
            className="rounded-full border border-spice-turmeric/40 px-6 py-2.5 text-sm font-semibold text-spice-cream hover:border-spice-turmeric hover:text-spice-turmeric"
          >
            تقديم طلب جديد
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Delivery Availability Notice */}
      <div className="flex items-center gap-3 rounded-2xl border border-spice-turmeric/30 bg-spice-chocolate/70 px-4 py-3 text-xs sm:text-sm text-spice-cream">
        <Truck className="h-5 w-5 shrink-0 text-spice-turmeric" />
        <span>{DELIVERY_CONFIG.noticeAr}</span>
      </div>

      {/* Honeypot Anti-Spam Field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website-hp">Website</label>
        <input
          id="website-hp"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* 1. Full Name */}
        <div>
          <label
            htmlFor="order-fullName"
            className="mb-1.5 block text-xs sm:text-sm font-semibold text-spice-cream"
          >
            الاسم الكامل <span className="text-spice-saffron">*</span>
          </label>
          <input
            id="order-fullName"
            type="text"
            required
            placeholder="مثال: أمين بن علي"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full rounded-xl border border-spice-beige/25 bg-spice-dark/90 px-4 py-3 text-sm text-spice-cream placeholder:text-spice-beige/45 focus:border-spice-turmeric focus:outline-none focus:ring-1 focus:ring-spice-turmeric"
          />
          {fieldErrors.fullName && (
            <p className="mt-1 text-xs text-red-400">{fieldErrors.fullName}</p>
          )}
        </div>

        {/* 2. Phone Number */}
        <div>
          <label
            htmlFor="order-phone"
            className="mb-1.5 block text-xs sm:text-sm font-semibold text-spice-cream"
          >
            رقم الهاتف <span className="text-spice-saffron">*</span>
          </label>
          <input
            id="order-phone"
            type="tel"
            dir="ltr"
            required
            placeholder="05 / 06 / 07 XX XX XX XX"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full rounded-xl border border-spice-beige/25 bg-spice-dark/90 px-4 py-3 text-left text-sm text-spice-cream placeholder:text-spice-beige/45 focus:border-spice-turmeric focus:outline-none focus:ring-1 focus:ring-spice-turmeric"
          />
          {fieldErrors.phone && (
            <p className="mt-1 text-xs text-red-400">{fieldErrors.phone}</p>
          )}
        </div>

        {/* 3. Wilaya (Fixed to Sidi Bel Abbès) */}
        <div>
          <label
            htmlFor="order-wilaya"
            className="mb-1.5 block text-xs sm:text-sm font-semibold text-spice-cream"
          >
            الولاية
          </label>
          <div className="relative">
            <input
              id="order-wilaya"
              type="text"
              readOnly
              value={SITE_CONFIG.wilayaFixed}
              className="w-full cursor-not-allowed rounded-xl border border-spice-turmeric/30 bg-spice-chocolate/55 px-4 py-3 text-sm font-bold text-spice-turmeric focus:outline-none"
            />
            <MapPin className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-spice-turmeric" />
          </div>
        </div>

        {/* 4. Municipality */}
        <div>
          <label
            htmlFor="order-municipality"
            className="mb-1.5 block text-xs sm:text-sm font-semibold text-spice-cream"
          >
            البلدية <span className="text-spice-saffron">*</span>
          </label>
          <select
            id="order-municipality"
            required
            value={municipality}
            onChange={(e) => setMunicipality(e.target.value)}
            className="w-full rounded-xl border border-spice-beige/25 bg-spice-dark/90 px-4 py-3 text-sm text-spice-cream focus:border-spice-turmeric focus:outline-none focus:ring-1 focus:ring-spice-turmeric"
          >
            <option value="">اختر البلدية...</option>
            {SIDI_BEL_ABBES_MUNICIPALITIES.map((commune) => (
              <option key={commune} value={commune}>
                {commune}
              </option>
            ))}
          </select>
          {fieldErrors.municipality && (
            <p className="mt-1 text-xs text-red-400">
              {fieldErrors.municipality}
            </p>
          )}
        </div>
      </div>

      {/* 5. Detailed Address */}
      <div>
        <label
          htmlFor="order-address"
          className="mb-1.5 block text-xs sm:text-sm font-semibold text-spice-cream"
        >
          العنوان بالتفصيل <span className="text-spice-saffron">*</span>
        </label>
        <input
          id="order-address"
          type="text"
          required
          placeholder="الحي، الشارع، رقم العمارة أو معلم قريب..."
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          className="w-full rounded-xl border border-spice-beige/25 bg-spice-dark/90 px-4 py-3 text-sm text-spice-cream placeholder:text-spice-beige/45 focus:border-spice-turmeric focus:outline-none focus:ring-1 focus:ring-spice-turmeric"
        />
        {fieldErrors.address && (
          <p className="mt-1 text-xs text-red-400">{fieldErrors.address}</p>
        )}
      </div>

      {/* 6 & 7. Product Selection + Quantity */}
      {isCartMode ? (
        <div className="rounded-2xl border border-spice-turmeric/25 bg-spice-chocolate/45 p-4 space-y-2">
          <p className="text-xs font-bold text-spice-turmeric">
            المنتجات المطلوبة من السلة:
          </p>
          <ul className="space-y-1.5 text-sm text-spice-cream">
            {cartItems.map((item) => (
              <li key={item.id} className="flex items-center justify-between">
                <span>
                  {item.nameAr} × {item.quantity}
                </span>
                <span className="text-spice-beige">
                  {item.unitPriceDzd !== null
                    ? formatPriceDzd(item.unitPriceDzd * item.quantity)
                    : "عند التأكيد"}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
          <div className="sm:col-span-8">
            <label
              htmlFor="order-product"
              className="mb-1.5 block text-xs sm:text-sm font-semibold text-spice-cream"
            >
              المنتج المطلوب <span className="text-spice-saffron">*</span>
            </label>
            <select
              id="order-product"
              value={selectedProductId}
              onChange={(e) => setSelectedProductId(e.target.value)}
              className="w-full rounded-xl border border-spice-beige/25 bg-spice-dark/90 px-4 py-3 text-sm text-spice-cream focus:border-spice-turmeric focus:outline-none focus:ring-1 focus:ring-spice-turmeric"
            >
              {selectableProducts.map((prod) => (
                <option key={prod.id} value={prod.id}>
                  {prod.nameAr}
                  {prod.priceDzd !== null ? ` — ${prod.priceDzd} DA` : " — السعر عند التأكيد"}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-4">
            <label className="mb-1.5 block text-xs sm:text-sm font-semibold text-spice-cream">
              الكمية
            </label>
            <div className="flex h-[46px] items-center justify-between rounded-xl border border-spice-beige/25 bg-spice-dark/90 px-3">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="إنقاص الكمية"
                className="rounded-lg p-1.5 text-spice-cream hover:bg-spice-chocolate hover:text-spice-turmeric"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="text-base font-bold text-spice-turmeric">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(50, q + 1))}
                aria-label="زيادة الكمية"
                className="rounded-lg p-1.5 text-spice-cream hover:bg-spice-chocolate hover:text-spice-turmeric"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 8. Additional Notes */}
      <div>
        <label
          htmlFor="order-notes"
          className="mb-1.5 block text-xs sm:text-sm font-semibold text-spice-cream"
        >
          ملاحظات إضافية (اختياري)
        </label>
        <textarea
          id="order-notes"
          rows={2}
          placeholder="أي تفاصيل حول وقت التوصيل المفضل أو طلب خاص..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full rounded-xl border border-spice-beige/25 bg-spice-dark/90 px-4 py-2.5 text-sm text-spice-cream placeholder:text-spice-beige/45 focus:border-spice-turmeric focus:outline-none focus:ring-1 focus:ring-spice-turmeric"
        />
      </div>

      {/* Totals Breakdown */}
      <div className="rounded-2xl border border-spice-turmeric/35 bg-gradient-to-br from-spice-chocolate/80 to-spice-dark p-4 sm:p-5 space-y-2.5 text-sm">
        <div className="flex items-center justify-between text-spice-beige">
          <span>المجموع الفرعي للمنتجات:</span>
          <span className="font-bold text-spice-cream">
            {formatPriceDzd(pricingSummary.subtotalDzd)}
          </span>
        </div>

        <div className="flex items-center justify-between text-spice-beige">
          <span>رسوم التوصيل ({municipality || "ولاية سيدي بلعباس"}):</span>
          <span className="font-semibold text-spice-cream">
            {pricingSummary.deliveryFeeDzd !== null
              ? formatPriceDzd(pricingSummary.deliveryFeeDzd)
              : "تُحدد حسب البلدية عند التأكيد"}
          </span>
        </div>

        <div className="spice-divider my-2" />

        <div className="flex items-center justify-between text-base sm:text-lg">
          <span className="font-bold text-spice-cream">المجموع الإجمالي:</span>
          <span className="font-extrabold text-spice-turmeric">
            {pricingSummary.totalDzd !== null
              ? pricingSummary.deliveryFeeDzd !== null
                ? `${formatPriceDzd(pricingSummary.totalDzd)}`
                : `${formatPriceDzd(pricingSummary.totalDzd)} + التوصيل`
              : "يُحدد عند التأكيد"}
          </span>
        </div>
      </div>

      {/* Server Error / Unconfigured Integration Warning */}
      {submitResult && !submitResult.ok && (
        <div
          role="alert"
          className={`flex items-start gap-3 rounded-2xl border p-4 text-xs sm:text-sm ${
            !submitResult.configured
              ? "border-spice-turmeric/50 bg-spice-turmeric/10 text-spice-cream"
              : "border-red-500/40 bg-red-950/40 text-red-200"
          }`}
        >
          <AlertTriangle className="h-5 w-5 shrink-0 text-spice-turmeric mt-0.5" />
          <div className="space-y-1">
            <p className="font-bold">
              {!submitResult.configured
                ? "تنبيه إعداد Google Sheets"
                : "تعذر إرسال الطلب"}
            </p>
            <p className="leading-relaxed opacity-90">{submitResult.message}</p>
          </div>
        </div>
      )}

      {/* Submit CTA */}
      <GoldenDustButton
        type="submit"
        variant="primary"
        disabled={isSubmitting}
        className="w-full py-4 text-base"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            <span>جاري إرسال الطلب...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            <span>تأكيد وإرسال الطلب</span>
          </>
        )}
      </GoldenDustButton>
    </form>
  );
}
