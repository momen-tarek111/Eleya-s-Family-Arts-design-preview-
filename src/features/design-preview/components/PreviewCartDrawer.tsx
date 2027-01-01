import { Clock, Gift, MapPin, Minus, Plus, ShieldCheck, Trash2, X } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { useState } from "react";

import { Badge } from "../../../components/ui/Badge.js";
import { Button } from "../../../components/ui/Button.js";
import type { AppLanguage } from "../../../i18n/index.js";
import { formatEgp } from "../../../lib/money.js";
import { PREVIEW_SHIPPING_GOVERNORATES } from "../preview-data.js";

export interface PreviewCartItem {
  key: string;
  name: { en: string; ar: string };
  variantLabel?: string | undefined;
  imageUrl: string;
  unitPrice: number;
  quantity: number;
  isSinglePiece: boolean;
  giftWrappingAvailable: boolean;
  giftWrappingFee: number;
  giftWrappingSelected: boolean;
}

interface PreviewCartDrawerProps {
  open: boolean;
  lang: AppLanguage;
  items: PreviewCartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onToggleGiftWrap: (key: string) => void;
  onRemove: (key: string) => void;
}

export function PreviewCartDrawer({
  open,
  lang,
  items,
  onClose,
  onUpdateQty,
  onToggleGiftWrap,
  onRemove,
}: PreviewCartDrawerProps) {
  const isRtl = lang === "ar";
  const [selectedGovCode, setSelectedGovCode] = useState<string>("CAIRO");

  const activeGov =
    PREVIEW_SHIPPING_GOVERNORATES.find((gov) => gov.code === selectedGovCode) ??
    PREVIEW_SHIPPING_GOVERNORATES[0]!;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const giftTotal = items.reduce(
    (sum, item) => sum + (item.giftWrappingSelected ? item.giftWrappingFee * item.quantity : 0),
    0,
  );
  const shippingFee = items.length > 0 ? activeGov.fee : 0;
  const grandTotal = subtotal + giftTotal + shippingFee;

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="bg-overlay fixed inset-0 backdrop-blur-xs"
          />

          <m.aside
            role="dialog"
            aria-modal="true"
            aria-label={isRtl ? "سلة التسوق" : "Shopping Bag"}
            initial={{ x: isRtl ? "-100%" : "100%" }}
            animate={{ x: 0 }}
            exit={{ x: isRtl ? "-100%" : "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="bg-elevated border-line-subtle relative z-10 flex h-full w-full max-w-md flex-col border-s shadow-2xl"
          >
            <div className="border-line-subtle flex items-center justify-between border-b px-5 py-4">
              <div>
                <h2 className="font-display text-ink text-xl font-semibold">
                  {isRtl ? "سلة المقتنيات" : "Collector Bag"}
                </h2>
                <p className="text-ink-muted text-xs">
                  {isRtl
                    ? "تُحسب الأسعار والشحن وتغليف الهدايا من الخادم"
                    : "Live pricing, shipping quote & gift-wrapping summary"}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={isRtl ? "إغلاق" : "Close"}
                className="text-ink-secondary hover:bg-mat flex h-10 w-10 cursor-pointer items-center justify-center rounded-full"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* 60-minute reservation meter */}
            <div className="bg-gold-bg border-gold/25 text-ink mx-5 mt-4 rounded-[3px] border p-3 text-xs">
              <div className="flex items-start gap-2.5">
                <Clock className="text-gold mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  {isRtl
                    ? "تُحجز الأعمال والقطع الفريدة لمدة 60 دقيقة عند إتمام الطلب للدفع الآمن عبر XPay."
                    : "Artworks & 1-of-1 pieces are held for 60 minutes upon checkout for XPay settlement."}
                </span>
              </div>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <div className="text-ink-muted py-16 text-center text-sm">
                  {isRtl
                    ? "سلتك فارغة حالياً — أضف عملاً فنياً للمعاينة."
                    : "Your bag is empty — add an artwork from the gallery to preview."}
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.key}
                    className="bg-surface border-line-subtle rounded-[3px] border p-3.5"
                  >
                    <div className="flex gap-3">
                      <img
                        src={item.imageUrl}
                        alt={item.name[lang]}
                        className="bg-mat border-line-subtle h-20 w-16 shrink-0 rounded-[2px] border object-cover p-0.5"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-ink truncate text-sm font-semibold">
                            {item.name[lang]}
                          </h3>
                          <button
                            type="button"
                            onClick={() => onRemove(item.key)}
                            aria-label={isRtl ? "حذف" : "Remove"}
                            className="text-ink-muted hover:text-danger cursor-pointer p-1"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        {item.variantLabel && (
                          <p className="text-ink-muted text-xs">{item.variantLabel}</p>
                        )}
                        {item.isSinglePiece && (
                          <Badge tone="gold" className="mt-1">
                            {isRtl ? "قطعة واحدة فقط 1/1" : "Max 1 (Unique Piece)"}
                          </Badge>
                        )}

                        <div className="mt-2.5 flex items-center justify-between">
                          <div className="border-line-subtle inline-flex items-center rounded-full border">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, -1)}
                              disabled={item.quantity <= 1}
                              className="text-ink px-2.5 py-1 disabled:opacity-35"
                              aria-label="Decrease"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="tabular-nums-isolate px-2 text-xs font-semibold">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, 1)}
                              disabled={item.isSinglePiece}
                              className="text-ink px-2.5 py-1 disabled:opacity-35"
                              aria-label="Increase"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <span className="text-ink tabular-nums-isolate text-sm font-bold">
                            {formatEgp(item.unitPrice * item.quantity, lang)}
                          </span>
                        </div>
                      </div>
                    </div>

                    {item.giftWrappingAvailable && (
                      <label className="border-line-subtle text-ink-secondary mt-3 flex cursor-pointer items-center justify-between border-t pt-2.5 text-xs">
                        <span className="inline-flex items-center gap-1.5">
                          <Gift className="text-gold h-3.5 w-3.5" />
                          {isRtl
                            ? `تغليف هدايا فاخر (+${formatEgp(item.giftWrappingFee, lang)} / قطعة)`
                            : `Museum Gift Presentation (+${formatEgp(item.giftWrappingFee, lang)} / unit)`}
                        </span>
                        <input
                          type="checkbox"
                          checked={item.giftWrappingSelected}
                          onChange={() => onToggleGiftWrap(item.key)}
                          className="accent-gold h-4 w-4 cursor-pointer"
                        />
                      </label>
                    )}
                  </div>
                ))
              )}
            </div>

            <div className="border-line-subtle bg-surface border-t p-5">
              {/* Interactive Governorate Shipping Quote Preview */}
              {items.length > 0 && (
                <div className="border-line-subtle bg-canvas mb-4 flex items-center justify-between gap-3 rounded-[3px] border px-3 py-2">
                  <label
                    htmlFor="preview-gov-select"
                    className="text-ink-secondary inline-flex items-center gap-1.5 text-xs font-medium"
                  >
                    <MapPin className="text-gold h-3.5 w-3.5 shrink-0" />
                    <span>{isRtl ? "تقدير الشحن لـ:" : "Shipping to:"}</span>
                  </label>
                  <select
                    id="preview-gov-select"
                    value={selectedGovCode}
                    onChange={(event) => setSelectedGovCode(event.target.value)}
                    className="bg-surface border-line-strong text-ink cursor-pointer rounded-[3px] border px-2.5 py-1 text-xs font-medium"
                  >
                    {PREVIEW_SHIPPING_GOVERNORATES.map((gov) => (
                      <option key={gov.code} value={gov.code}>
                        {gov.name[lang]} ({formatEgp(gov.fee, lang)})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="space-y-1.5 text-sm">
                <div className="text-ink-secondary flex justify-between">
                  <span>{isRtl ? "المجموع الفرعي" : "Subtotal"}</span>
                  <span className="tabular-nums-isolate">{formatEgp(subtotal, lang)}</span>
                </div>
                <div className="text-ink-secondary flex justify-between">
                  <span>{isRtl ? "تغليف الهدايا" : "Gift Wrapping"}</span>
                  <span className="tabular-nums-isolate">{formatEgp(giftTotal, lang)}</span>
                </div>
                <div className="text-ink-secondary flex justify-between">
                  <span>
                    {isRtl ? `الشحن (${activeGov.name.ar})` : `Shipping (${activeGov.name.en})`}
                  </span>
                  <span className="tabular-nums-isolate">{formatEgp(shippingFee, lang)}</span>
                </div>
                <div className="text-ink border-line-subtle flex justify-between border-t pt-2 text-base font-bold">
                  <span>{isRtl ? "الإجمالي التقديري" : "Estimated Total"}</span>
                  <span className="tabular-nums-isolate">{formatEgp(grandTotal, lang)}</span>
                </div>
              </div>

              <Button fullWidth size="lg" className="mt-4" disabled={items.length === 0}>
                <ShieldCheck className="h-4 w-4" />
                {isRtl ? "إتمام الطلب والدفع عبر XPay" : "Proceed to XPay Checkout"}
              </Button>
            </div>
          </m.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
