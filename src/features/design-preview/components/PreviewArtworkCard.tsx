import { ArrowUpRight, Eye, Heart, ShoppingBag, Sparkles, Star } from "lucide-react";
import { useState } from "react";

import { CurtainImage } from "../../../components/motion/CurtainImage.js";
import { SpotlightTiltCard } from "../../../components/motion/SpotlightTiltCard.js";
import { Badge } from "../../../components/ui/Badge.js";
import { Button } from "../../../components/ui/Button.js";
import type { AppLanguage } from "../../../i18n/index.js";
import { cn } from "../../../lib/cn.js";
import { formatEgp } from "../../../lib/money.js";
import type { PreviewArtwork } from "../preview-data.js";

interface PreviewArtworkCardProps {
  artwork: PreviewArtwork;
  lang: AppLanguage;
  isFavorite: boolean;
  featured?: boolean;
  onToggleFavorite: (id: string) => void;
  onInspect: (artwork: PreviewArtwork) => void;
  onAddToCart: (artwork: PreviewArtwork, variantLabel?: string, priceOverride?: number) => void;
}

export function PreviewArtworkCard({
  artwork,
  lang,
  isFavorite,
  featured = false,
  onToggleFavorite,
  onInspect,
  onAddToCart,
}: PreviewArtworkCardProps) {
  const isRtl = lang === "ar";
  const [selectedVariantId, setSelectedVariantId] = useState<string | undefined>(
    artwork.variants?.[0]?.id,
  );

  const activeVariant = artwork.variants?.find((variant) => variant.id === selectedVariantId);
  const displayPrice = activeVariant ? activeVariant.price : artwork.finalPrice;
  const isAvailable = activeVariant
    ? activeVariant.isAvailable
    : artwork.availability === "IN_STOCK";
  const hasDiscount = !activeVariant && artwork.finalPrice < artwork.price;

  const aspectClass = featured
    ? "aspect-[4/4.2] md:aspect-[4/4.6]"
    : artwork.filterKey === "ceramics"
      ? "aspect-[4/3.6]"
      : "aspect-[3/3.8]";

  return (
    <SpotlightTiltCard enableTilt={artwork.isSinglePiece}>
      <div
        className={cn(
          "flex h-full flex-col",
          featured && "md:grid md:grid-cols-12 md:items-stretch",
        )}
      >
        {/* Framed Museum Mat Container */}
        <div
          className={cn(
            "bg-mat border-line-subtle relative p-3 sm:p-4",
            featured ? "md:col-span-7 md:border-e md:p-5" : "border-b",
          )}
        >
          {/* Exhibition Plate Number */}
          <span className="text-ink-muted tabular-nums-isolate mb-2 block text-[11px] font-medium tracking-[0.18em] uppercase">
            {isRtl ? `لوحة رقم ${artwork.plateNumber}` : `PLATE NO. ${artwork.plateNumber}`}
          </span>

          <div className="border-line-strong/40 relative overflow-hidden border">
            <CurtainImage
              src={artwork.imageUrl}
              alt={artwork.name[lang]}
              aspectClassName={aspectClass}
              imgClassName="group-hover:scale-[1.04]"
            />

            {/* Top Floating Badges */}
            <div className="pointer-events-none absolute inset-x-2.5 top-2.5 flex items-start justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {artwork.isSinglePiece && (
                  <Badge tone="gold" className="backdrop-blur-md">
                    <Sparkles className="h-3 w-3" />
                    {isRtl ? "قطعة فريدة 1 من 1" : "1 of 1 Unique"}
                  </Badge>
                )}
                {hasDiscount && artwork.discountPercent && (
                  <Badge tone="terracotta" className="backdrop-blur-md">
                    -{artwork.discountPercent}%
                  </Badge>
                )}
              </div>

              {/* Favorite Heart (Always visible on mobile, quiet hover reveal on desktop unless active) */}
              <button
                type="button"
                aria-label={isRtl ? "أضف إلى المفضلة" : "Toggle favorite"}
                onClick={() => onToggleFavorite(artwork.id)}
                className={cn(
                  "bg-glass border-line-subtle text-ink pointer-events-auto flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition-all duration-300 hover:scale-105 active:scale-95",
                  !isFavorite &&
                    "md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100",
                )}
              >
                <Heart
                  className={cn(
                    "h-4 w-4 transition-colors",
                    isFavorite ? "fill-terracotta text-terracotta" : "text-ink",
                  )}
                />
              </button>
            </div>

            {/* Wall-Mount & Loupe Inspect Trigger */}
            <button
              type="button"
              onClick={() => onInspect(artwork)}
              className="bg-glass border-line-subtle text-ink absolute end-2.5 bottom-2.5 inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium backdrop-blur-md transition-all duration-300 hover:scale-105 md:translate-y-1 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:focus-visible:translate-y-0 md:focus-visible:opacity-100"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>{isRtl ? "معاينة على الحائط" : "Wall & Loupe"}</span>
            </button>
          </div>
        </div>

        {/* Museum Plaque Details */}
        <div
          className={cn(
            "flex flex-1 flex-col justify-between p-4 sm:p-5",
            featured && "md:col-span-5 md:p-7",
          )}
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-gold text-[11px] font-semibold tracking-[0.14em] uppercase rtl:tracking-normal">
                {artwork.category[lang]}
              </span>
              {artwork.ratingCount > 0 && (
                <span className="text-ink-secondary inline-flex items-center gap-1 text-xs font-semibold">
                  <Star className="fill-gold text-gold h-3.5 w-3.5" />
                  <span className="tabular-nums-isolate">{artwork.ratingAverage.toFixed(1)}</span>
                </span>
              )}
            </div>

            <h3
              className={cn(
                "font-display text-ink mt-2 font-semibold leading-snug",
                featured ? "text-2xl sm:text-3xl" : "text-xl",
              )}
            >
              {artwork.name[lang]}
            </h3>

            <p className="text-ink-muted mt-1 text-xs italic">{artwork.medium[lang]}</p>

            <p
              className={cn(
                "text-ink-secondary mt-2.5 text-xs leading-relaxed sm:text-sm",
                !featured && "line-clamp-2",
              )}
            >
              {artwork.description[lang]}
            </p>

            {featured && (
              <dl className="border-line-subtle mt-5 space-y-2 border-t pt-4 text-xs">
                <div className="flex justify-between gap-2">
                  <dt className="text-ink-muted">{isRtl ? "الأبعاد" : "Dimensions"}</dt>
                  <dd className="text-ink tabular-nums-isolate font-medium">
                    {artwork.dimensions}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-ink-muted">{isRtl ? "الإصدار" : "Edition"}</dt>
                  <dd className="text-gold font-semibold">
                    {isRtl ? "نسخة وحيدة موثّقة 1 من 1" : "Certified 1 of 1 Original"}
                  </dd>
                </div>
              </dl>
            )}

            {/* Interactive Variant Swatches */}
            {artwork.variants && artwork.variants.length > 0 && (
              <div className="mt-4">
                <span className="text-ink-muted mb-2 block text-[11px] font-medium">
                  {isRtl ? "اختر التشطيب والمقاس:" : "Select finish & size:"}
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  {artwork.variants.map((variant) => {
                    const selected = variant.id === activeVariant?.id;

                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariantId(variant.id)}
                        className={cn(
                          "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs transition-all",
                          selected
                            ? "border-gold bg-gold-bg text-ink font-semibold"
                            : "border-line-subtle text-ink-secondary hover:border-line-strong",
                          !variant.isAvailable && "opacity-45",
                        )}
                      >
                        <span
                          className="h-3 w-3 rounded-full border border-black/20"
                          style={{ backgroundColor: variant.color.code }}
                        />
                        <span>{variant.size[lang]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="border-line-subtle mt-5 flex flex-wrap items-end justify-between gap-3 border-t pt-4">
            <div>
              {hasDiscount && (
                <span className="text-ink-muted tabular-nums-isolate block text-xs line-through">
                  {formatEgp(artwork.price, lang)}
                </span>
              )}
              <span className="text-ink tabular-nums-isolate text-lg font-bold">
                {formatEgp(displayPrice, lang)}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {featured && (
                <Button variant="secondary" size="sm" onClick={() => onInspect(artwork)}>
                  <span>{isRtl ? "معاينة الحائط" : "View on Wall"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
                </Button>
              )}
              <Button
                size="sm"
                variant={artwork.isSinglePiece ? "gold" : "primary"}
                disabled={!isAvailable}
                onClick={() =>
                  onAddToCart(
                    artwork,
                    activeVariant
                      ? `${activeVariant.color[lang]} · ${activeVariant.size[lang]}`
                      : undefined,
                    displayPrice,
                  )
                }
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                {isAvailable ? (isRtl ? "أضف للسلة" : "Acquire") : isRtl ? "نفدت" : "Sold Out"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </SpotlightTiltCard>
  );
}
