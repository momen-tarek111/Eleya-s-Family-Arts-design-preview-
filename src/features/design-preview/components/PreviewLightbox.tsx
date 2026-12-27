import { X } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { useEffect } from "react";

import { Badge } from "../../../components/ui/Badge.js";
import type { AppLanguage } from "../../../i18n/index.js";
import { formatEgp } from "../../../lib/money.js";
import type { PreviewArtwork } from "../preview-data.js";

interface PreviewLightboxProps {
  artwork: PreviewArtwork | null;
  lang: AppLanguage;
  onClose: () => void;
}

export function PreviewLightbox({ artwork, lang, onClose }: PreviewLightboxProps) {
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

  return (
    <AnimatePresence>
      {artwork && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="bg-overlay fixed inset-0 backdrop-blur-md"
          />

          <m.div
            role="dialog"
            aria-modal="true"
            aria-label={artwork.name[lang]}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.25 }}
            className="bg-elevated border-line-subtle relative z-10 grid max-h-[90dvh] w-full max-w-4xl overflow-hidden rounded-2xl border shadow-2xl md:grid-cols-2"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={lang === "ar" ? "إغلاق" : "Close"}
              className="bg-glass border-line-subtle text-ink absolute end-3 top-3 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="bg-mat flex items-center justify-center overflow-hidden p-4 sm:p-6">
              <img
                src={artwork.imageUrl}
                alt={artwork.name[lang]}
                className="max-h-[45dvh] w-full rounded-lg object-contain md:max-h-[75dvh]"
              />
            </div>

            <div className="flex flex-col justify-between overflow-y-auto p-6">
              <div>
                <div className="flex flex-wrap gap-2">
                  <Badge tone="neutral">{artwork.category[lang]}</Badge>
                  {artwork.isSinglePiece && (
                    <Badge tone="gold">
                      {lang === "ar" ? "قطعة فريدة 1 من 1" : "1 of 1 Unique"}
                    </Badge>
                  )}
                </div>
                <h2 className="font-display text-ink mt-3 text-2xl font-semibold sm:text-3xl">
                  {artwork.name[lang]}
                </h2>
                <p className="text-ink-secondary mt-3 text-sm leading-relaxed">
                  {artwork.description[lang]}
                </p>

                <dl className="border-line-subtle mt-6 space-y-2 border-t pt-4 text-xs sm:text-sm">
                  <div className="flex justify-between">
                    <dt className="text-ink-muted">{lang === "ar" ? "الأبعاد" : "Dimensions"}</dt>
                    <dd className="text-ink tabular-nums-isolate font-medium">
                      {artwork.dimensions}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-ink-muted">
                      {lang === "ar" ? "تغليف الهدايا" : "Gift Wrapping"}
                    </dt>
                    <dd className="text-ink font-medium">
                      {artwork.giftWrapping.isAvailable
                        ? formatEgp(artwork.giftWrapping.fee, lang)
                        : lang === "ar"
                          ? "غير متاح"
                          : "Not Available"}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="border-line-subtle mt-6 border-t pt-4">
                <span className="text-ink tabular-nums-isolate text-2xl font-bold">
                  {formatEgp(artwork.finalPrice, lang)}
                </span>
              </div>
            </div>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
}
