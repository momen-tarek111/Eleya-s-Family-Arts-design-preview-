import { Eye, Heart, ShoppingBag, Sparkles, Star } from "lucide-react";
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
  onToggleFavorite: (id: string) => void;
  onInspect: (artwork: PreviewArtwork) => void;
  onAddToCart: (artwork: PreviewArtwork, variantLabel?: string, priceOverride?: number) => void;
}

export function PreviewArtworkCard({
  artwork,
  lang,
  isFavorite,
  onToggleFavorite,
  onInspect,
  onAddToCart,
}: PreviewArtworkCardProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string | undefined>(
    artwork.variants?.[0]?.id,
  );

  const activeVariant = artwork.variants?.find((variant) => variant.id === selectedVariantId);
  const displayPrice = activeVariant ? activeVariant.price : artwork.finalPrice;
  const isAvailable = activeVariant
    ? activeVariant.isAvailable
    : artwork.availability === "IN_STOCK";
  const hasDiscount = !activeVariant && artwork.finalPrice < artwork.price;

  return (
    <SpotlightTiltCard enableTilt={artwork.isSinglePiece}>
      <div className="relative">
        <CurtainImage
          src={artwork.imageUrl}
          alt={artwork.name[lang]}
          imgClassName="group-hover:scale-105"
        />

        {/* Top Badges */}
        <div className="pointer-events-none absolute inset-x-3 top-3 flex items-start justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {artwork.isSinglePiece && (
              <Badge tone="gold" className="backdrop-blur-md">
                <Sparkles className="h-3 w-3" />
                {lang === "ar" ? "قطعة فريدة 1 من 1" : "1 of 1 Unique"}
              </Badge>
            )}
            {hasDiscount && artwork.discountPercent && (
              <Badge tone="terracotta" className="backdrop-blur-md">
                -{artwork.discountPercent}%
              </Badge>
            )}
          </div>

          <button
            type="button"
            aria-label={lang === "ar" ? "أضف إلى المفضلة" : "Toggle favorite"}
            onClick={() => onToggleFavorite(artwork.id)}
            className="bg-glass border-line-subtle text-ink pointer-events-auto flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition-transform duration-200 hover:scale-105 active:scale-95"
          >
            <Heart
              className={cn(
                "h-4 w-4 transition-colors",
                isFavorite ? "fill-terracotta text-terracotta" : "text-ink",
              )}
            />
          </button>
        </div>

        {/* Quick Inspect button */}
        <button
          type="button"
          onClick={() => onInspect(artwork)}
          className="bg-glass border-line-subtle text-ink absolute end-3 bottom-3 inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium backdrop-blur-md transition-all duration-200 hover:scale-105"
        >
          <Eye className="h-3.5 w-3.5" />
          {lang === "ar" ? "معاينة" : "Inspect"}
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-ink-muted text-xs font-medium">{artwork.category[lang]}</span>
            {artwork.ratingCount > 0 && (
              <span className="text-gold inline-flex items-center gap-1 text-xs font-semibold">
                <Star className="fill-gold h-3.5 w-3.5" />
                <span className="tabular-nums-isolate">{artwork.ratingAverage.toFixed(1)}</span>
              </span>
            )}
          </div>

          <h3 className="font-display text-ink mt-1.5 text-xl font-semibold leading-snug">
            {artwork.name[lang]}
          </h3>
          <p className="text-ink-secondary mt-1 line-clamp-2 text-xs leading-relaxed sm:text-sm">
            {artwork.description[lang]}
          </p>

          {/* Interactive Variant Selector */}
          {artwork.variants && artwork.variants.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {artwork.variants.map((variant) => {
                const selected = variant.id === activeVariant?.id;

                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setSelectedVariantId(variant.id)}
                    title={`${variant.color[lang]} – ${variant.size[lang]}`}
                    className={cn(
                      "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs transition-all",
                      selected
                        ? "border-gold bg-gold-bg text-ink font-semibold"
                        : "border-line-subtle text-ink-secondary hover:border-line-strong",
                      !variant.isAvailable && "opacity-50",
                    )}
                  >
                    <span
                      className="h-3 w-3 rounded-full border border-black/15"
                      style={{ backgroundColor: variant.color.code }}
                    />
                    <span>{variant.size[lang]}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="border-line-subtle mt-4 flex items-end justify-between gap-3 border-t pt-3.5">
          <div>
            {hasDiscount && (
              <span className="text-ink-muted tabular-nums-isolate block text-xs line-through">
                {formatEgp(artwork.price, lang)}
              </span>
            )}
            <span className="text-ink tabular-nums-isolate text-base font-bold sm:text-lg">
              {formatEgp(displayPrice, lang)}
            </span>
          </div>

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
            {isAvailable
              ? lang === "ar"
                ? "أضف للسلة"
                : "Add to Bag"
              : lang === "ar"
                ? "غير متاح"
                : "Unavailable"}
          </Button>
        </div>
      </div>
    </SpotlightTiltCard>
  );
}
