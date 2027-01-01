import { Frame, ShoppingBag, X, ZoomIn, ZoomOut } from "lucide-react";
import { AnimatePresence, m, useMotionTemplate, useMotionValue } from "motion/react";
import { useEffect, useState, type MouseEvent } from "react";

import { Badge } from "../../../components/ui/Badge.js";
import { Button } from "../../../components/ui/Button.js";
import type { AppLanguage } from "../../../i18n/index.js";
import { cn } from "../../../lib/cn.js";
import { formatEgp } from "../../../lib/money.js";
import type { PreviewArtwork } from "../preview-data.js";

type WallFinish = "travertine" | "obsidian" | "oak";

interface PreviewLightboxProps {
  artwork: PreviewArtwork | null;
  lang: AppLanguage;
  onClose: () => void;
  onAddToCart: (artwork: PreviewArtwork) => void;
}

const WALL_STYLES: Record<
  WallFinish,
  { label: { en: string; ar: string }; bgClass: string; chipColor: string }
> = {
  travertine: {
    label: { en: "Limestone Wall", ar: "حائط جيري" },
    bgClass: "bg-gradient-to-b from-[#ECE6DA] to-[#DED6C6]",
    chipColor: "#E7E1D5",
  },
  obsidian: {
    label: { en: "Obsidian Gallery", ar: "حائط فحمي" },
    bgClass: "bg-gradient-to-b from-[#131A20] to-[#0B0F13]",
    chipColor: "#141B21",
  },
  oak: {
    label: { en: "Warm Atelier", ar: "ستوديو دافئ" },
    bgClass: "bg-gradient-to-b from-[#C9B398] to-[#B09778]",
    chipColor: "#C1AA8C",
  },
};

export function PreviewLightbox({ artwork, lang, onClose, onAddToCart }: PreviewLightboxProps) {
  const isRtl = lang === "ar";
  const [wall, setWall] = useState<WallFinish>("travertine");
  const [isZoomed, setIsZoomed] = useState(false);

  const panX = useMotionValue(50);
  const panY = useMotionValue(50);
  const transformOrigin = useMotionTemplate`${panX}% ${panY}%`;

  useEffect(() => {
    if (!artwork) {
      return;
    }

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [artwork, onClose]);

  const handleClose = () => {
    setIsZoomed(false);
    onClose();
  };

  const handlePointerMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!isZoomed) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height) * 100));

    panX.set(x);
    panY.set(y);
  };

  return (
    <AnimatePresence>
      {artwork && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="bg-overlay fixed inset-0 backdrop-blur-md"
          />

          <m.div
            role="dialog"
            aria-modal="true"
            aria-label={artwork.name[lang]}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="bg-elevated border-line-subtle relative z-10 grid max-h-[92dvh] w-full max-w-5xl overflow-hidden rounded-[4px] border shadow-2xl lg:grid-cols-12"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label={isRtl ? "إغلاق" : "Close"}
              className="bg-glass border-line-subtle text-ink absolute end-3 top-3 z-30 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition-transform hover:scale-105"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Interactive Room Wall & Loupe Stage */}
            <div
              className={cn(
                "relative flex min-h-[300px] flex-col items-center justify-between overflow-hidden p-5 transition-colors duration-500 sm:min-h-[420px] sm:p-8 lg:col-span-7",
                WALL_STYLES[wall].bgClass,
              )}
            >
              {/* Subtle gallery ceiling spotlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-radial from-white/25 via-transparent to-transparent"
              />

              <div className="relative z-10 flex w-full flex-wrap items-center justify-between gap-2 pe-10">
                <div className="bg-glass border-line-subtle inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium backdrop-blur-md">
                  <Frame className="text-gold h-3.5 w-3.5" />
                  <span className="text-ink">
                    {isRtl ? "معاينة معلّقة على الحائط" : "In-Situ Wall Preview"}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setIsZoomed((prev) => !prev)}
                  className="bg-glass border-line-subtle text-ink inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold backdrop-blur-md transition-transform hover:scale-105"
                >
                  {isZoomed ? (
                    <>
                      <ZoomOut className="h-3.5 w-3.5" />
                      <span>{isRtl ? "إلغاء التكبير 1x" : "Reset 1x"}</span>
                    </>
                  ) : (
                    <>
                      <ZoomIn className="h-3.5 w-3.5" />
                      <span>{isRtl ? "تكبير التفاصيل 2x" : "Inspect Texture 2x"}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Framed Artwork Hanging on Selected Wall */}
              <div
                onMouseMove={handlePointerMove}
                onClick={() => setIsZoomed((prev) => !prev)}
                className={cn(
                  "relative z-10 my-4 max-w-[320px] overflow-hidden border-[6px] border-[#1D252C] bg-[#FAF8F3] p-3 shadow-[0_26px_45px_-12px_rgba(0,0,0,0.45)] sm:max-w-[380px] sm:p-4",
                  isZoomed ? "cursor-zoom-out" : "cursor-zoom-in",
                )}
              >
                <div className="overflow-hidden border border-black/10">
                  <m.img
                    src={artwork.imageUrl}
                    alt={artwork.name[lang]}
                    style={{ transformOrigin }}
                    animate={{ scale: isZoomed ? 1.9 : 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 28 }}
                    className="max-h-[38dvh] w-full object-contain lg:max-h-[52dvh]"
                  />
                </div>
              </div>

              {/* Wall Finish Switcher */}
              <div className="bg-glass border-line-subtle relative z-10 flex flex-wrap items-center justify-center gap-1.5 rounded-full border p-1.5 backdrop-blur-md">
                {(Object.keys(WALL_STYLES) as WallFinish[]).map((finishKey) => {
                  const active = wall === finishKey;

                  return (
                    <button
                      key={finishKey}
                      type="button"
                      onClick={() => setWall(finishKey)}
                      className={cn(
                        "inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs transition-all",
                        active
                          ? "bg-accent text-on-accent font-semibold"
                          : "text-ink-secondary hover:text-ink",
                      )}
                    >
                      <span
                        className="h-3 w-3 rounded-full border border-black/20"
                        style={{ backgroundColor: WALL_STYLES[finishKey].chipColor }}
                      />
                      <span>{WALL_STYLES[finishKey].label[lang]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Artwork Provenance & Acquisition Panel */}
            <div className="flex flex-col justify-between overflow-y-auto p-6 sm:p-7 lg:col-span-5">
              <div>
                <div className="flex flex-wrap gap-2 pe-8">
                  <Badge tone="neutral">{artwork.category[lang]}</Badge>
                  {artwork.isSinglePiece && (
                    <Badge tone="gold">{isRtl ? "قطعة فريدة 1 من 1" : "1 of 1 Unique"}</Badge>
                  )}
                </div>

                <h2 className="font-display text-ink mt-3 text-2xl font-semibold sm:text-3xl">
                  {artwork.name[lang]}
                </h2>
                <p className="text-gold mt-1 text-xs font-medium italic">{artwork.medium[lang]}</p>

                <p className="text-ink-secondary mt-4 text-sm leading-relaxed">
                  {artwork.description[lang]}
                </p>

                <dl className="border-line-subtle mt-6 space-y-2.5 border-t pt-4 text-xs sm:text-sm">
                  <div className="flex justify-between">
                    <dt className="text-ink-muted">{isRtl ? "رقم اللوحة" : "Catalog Plate"}</dt>
                    <dd className="text-ink tabular-nums-isolate font-medium">
                      NO. {artwork.plateNumber}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-ink-muted">{isRtl ? "الأبعاد" : "Dimensions"}</dt>
                    <dd className="text-ink tabular-nums-isolate font-medium">
                      {artwork.dimensions}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-ink-muted">{isRtl ? "تغليف الهدايا" : "Gift Wrapping"}</dt>
                    <dd className="text-ink font-medium">
                      {artwork.giftWrapping.isAvailable
                        ? formatEgp(artwork.giftWrapping.fee, lang)
                        : isRtl
                          ? "غير متاح"
                          : "Not Available"}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="border-line-subtle mt-6 space-y-4 border-t pt-5">
                <div className="flex items-baseline justify-between">
                  <span className="text-ink-muted text-xs">
                    {isRtl ? "سعر الاقتناء" : "Acquisition Price"}
                  </span>
                  <span className="text-ink tabular-nums-isolate text-2xl font-bold">
                    {formatEgp(artwork.finalPrice, lang)}
                  </span>
                </div>

                <Button
                  fullWidth
                  size="lg"
                  variant={artwork.isSinglePiece ? "gold" : "primary"}
                  onClick={() => {
                    onAddToCart(artwork);
                    handleClose();
                  }}
                >
                  <ShoppingBag className="h-4 w-4" />
                  {isRtl ? "أضف العمل إلى السلة" : "Acquire Artwork"}
                </Button>
              </div>
            </div>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
}
