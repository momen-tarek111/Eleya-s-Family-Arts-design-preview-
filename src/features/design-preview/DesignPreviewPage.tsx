import { ArrowRight, Globe, Moon, Palette, ShoppingBag, Sparkles, Sun, Video } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

import { BrandLogo } from "../../components/common/BrandLogo.js";
import { RevealSection } from "../../components/motion/RevealSection.js";
import { Badge } from "../../components/ui/Badge.js";
import { Button } from "../../components/ui/Button.js";
import { siteConfig } from "../../config/site.config.js";
import { formatEgp } from "../../lib/money.js";
import { useUiStore } from "../../store/ui.store.js";
import { PreviewArtworkCard } from "./components/PreviewArtworkCard.js";
import { PreviewCartDrawer, type PreviewCartItem } from "./components/PreviewCartDrawer.js";
import { PreviewDashboardSection } from "./components/PreviewDashboardSection.js";
import { PreviewLightbox } from "./components/PreviewLightbox.js";
import { PREVIEW_ARTWORKS, type PreviewArtwork } from "./preview-data.js";

const GALLERY_EASE = [0.22, 1, 0.36, 1] as const;

export function DesignPreviewPage() {
  const { resolvedTheme, lang, toggleTheme, toggleLanguage } = useUiStore();
  const isRtl = lang === "ar";

  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [favoriteIds, setFavoriteIds] = useState<string[]>(["art-unique"]);
  const [inspectedArtwork, setInspectedArtwork] = useState<PreviewArtwork | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<PreviewCartItem[]>([
    {
      key: "art-discounted",
      name: PREVIEW_ARTWORKS[1]!.name,
      imageUrl: PREVIEW_ARTWORKS[1]!.imageUrl,
      unitPrice: PREVIEW_ARTWORKS[1]!.finalPrice,
      quantity: 1,
      isSinglePiece: false,
      giftWrappingAvailable: true,
      giftWrappingFee: 50,
      giftWrappingSelected: true,
    },
  ]);

  const slides = siteConfig.hero.fallbackSlides;
  const activeSlide = slides[activeSlideIndex] ?? slides[0]!;
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleToggleFavorite = (id: string) => {
    setFavoriteIds((prev) => {
      const exists = prev.includes(id);
      toast.success(
        exists
          ? isRtl
            ? "تمت الإزالة من المفضلة"
            : "Removed from favorites"
          : isRtl
            ? "تمت الإضافة إلى المفضلة"
            : "Saved to favorites",
      );

      return exists ? prev.filter((item) => item !== id) : [...prev, id];
    });
  };

  const handleAddToCart = (
    artwork: PreviewArtwork,
    variantLabel?: string,
    priceOverride?: number,
  ) => {
    const key = variantLabel ? `${artwork.id}:${variantLabel}` : artwork.id;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);

      if (existing) {
        if (existing.isSinglePiece) {
          toast.info(
            isRtl
              ? "القطعة الفريدة يُسمح بوحدة واحدة فقط منها في السلة"
              : "Unique 1-of-1 pieces are limited to quantity 1",
          );
          return prev;
        }

        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }

      return [
        ...prev,
        {
          key,
          name: artwork.name,
          variantLabel,
          imageUrl: artwork.imageUrl,
          unitPrice: priceOverride ?? artwork.finalPrice,
          quantity: 1,
          isSinglePiece: artwork.isSinglePiece,
          giftWrappingAvailable: artwork.giftWrapping.isAvailable,
          giftWrappingFee: artwork.giftWrapping.fee,
          giftWrappingSelected: false,
        },
      ];
    });

    toast.success(isRtl ? "تمت إضافة العمل إلى السلة" : "Artwork added to your bag");
    setCartOpen(true);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.key === key
          ? { ...item, quantity: Math.max(1, item.isSinglePiece ? 1 : item.quantity + delta) }
          : item,
      ),
    );
  };

  const handleToggleGiftWrap = (key: string) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.key === key ? { ...item, giftWrappingSelected: !item.giftWrappingSelected } : item,
      ),
    );
  };

  const handleRemoveCartItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const swatches = [
    { name: "Canvas", token: "bg-canvas", hex: resolvedTheme === "dark" ? "#0D1216" : "#F6F4EE" },
    { name: "Surface", token: "bg-surface", hex: resolvedTheme === "dark" ? "#141B21" : "#FFFFFF" },
    { name: "Mat", token: "bg-mat", hex: resolvedTheme === "dark" ? "#192128" : "#ECE8DF" },
    { name: "Primary", token: "bg-accent", hex: resolvedTheme === "dark" ? "#E4A548" : "#1D323E" },
    { name: "Ochre", token: "bg-gold", hex: resolvedTheme === "dark" ? "#EAB45E" : "#B87318" },
    {
      name: "Terracotta",
      token: "bg-terracotta",
      hex: resolvedTheme === "dark" ? "#E48462" : "#B85835",
    },
    { name: "Sage", token: "bg-sage", hex: resolvedTheme === "dark" ? "#74B09D" : "#3F7363" },
  ];

  return (
    <div className="bg-canvas text-ink min-h-dvh transition-colors duration-300">
      <title>
        {isRtl ? "معاينة التصميم | إلياس جاليري" : "Design System Preview | Eleya's Family Arts"}
      </title>
      <meta name="robots" content="noindex, nofollow" />

      {/* Sticky Responsive Preview Header */}
      <header className="bg-glass border-line-subtle sticky top-0 z-40 border-b backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-10">
          <div className="flex items-center gap-3">
            <BrandLogo variant="horizontal" />
            <Badge tone="gold" className="hidden sm:inline-flex">
              <Palette className="h-3 w-3" />
              {isRtl ? "معاينة العميل" : "Client Sign-Off Preview"}
            </Badge>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLanguage}
              className="border-line-strong bg-surface text-ink hover:bg-mat inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition-colors sm:text-sm"
            >
              <Globe className="h-4 w-4" />
              <span>{isRtl ? "English" : "العربية"}</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle Light/Dark theme"
              className="border-line-strong bg-surface text-ink hover:bg-mat inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition-colors sm:text-sm"
            >
              {resolvedTheme === "dark" ? (
                <>
                  <Sun className="text-gold h-4 w-4" />
                  <span className="hidden sm:inline">{isRtl ? "فاتح" : "Light"}</span>
                </>
              ) : (
                <>
                  <Moon className="h-4 w-4" />
                  <span className="hidden sm:inline">{isRtl ? "داكن" : "Dark"}</span>
                </>
              )}
            </button>

            <Button size="sm" onClick={() => setCartOpen(true)} className="min-h-10 px-4">
              <ShoppingBag className="h-4 w-4" />
              <span className="tabular-nums-isolate">{cartCount}</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] space-y-16 px-4 py-8 sm:space-y-24 sm:px-6 sm:py-12 lg:px-10">
        {/* 1. Interactive Editorial Hero */}
        <section className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="order-2 space-y-6 lg:order-1 lg:col-span-6">
            <m.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: GALLERY_EASE }}
            >
              <Badge tone="gold">
                <Sparkles className="h-3.5 w-3.5" />
                {isRtl ? "معرض الفن المعاصر والمقتنيات اليدوية" : "Contemporary Art & Atelier"}
              </Badge>

              <h1
                className="font-display text-ink mt-4 font-semibold tracking-tight rtl:tracking-normal"
                style={{
                  fontSize: "clamp(2.15rem, 4.5vw + 0.85rem, 4.25rem)",
                  lineHeight: isRtl ? 1.24 : 1.06,
                }}
              >
                {isRtl
                  ? "أعمال فنية أصلية تمنح مساحتك روحاً خالدة"
                  : "Curated Original Art Crafted for Living Spaces"}
              </h1>

              <p className="text-ink-secondary mt-4 max-w-xl text-sm leading-relaxed sm:text-base">
                {siteConfig.about[lang]}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Button
                  size="lg"
                  onClick={() => {
                    document
                      .getElementById("catalog-showcase")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  <span>{isRtl ? "استكشف المعرض" : "Explore the Gallery"}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => setInspectedArtwork(PREVIEW_ARTWORKS[3]!)}
                >
                  <span>{isRtl ? "معاينة قطعة فريدة 1/1" : "Inspect 1-of-1 Piece"}</span>
                </Button>
              </div>
            </m.div>

            {/* Future Video Slot Notice */}
            <div className="border-line-subtle bg-surface flex items-center gap-3 rounded-2xl border p-3.5 text-xs">
              <div className="bg-terracotta-bg text-terracotta flex h-9 w-9 shrink-0 items-center justify-center rounded-xl">
                <Video className="h-4 w-4" />
              </div>
              <p className="text-ink-secondary">
                {isRtl
                  ? "مساحة الـ Hero جاهزة لاستقبال فيديو تعريفي (AI أو تصوير حقيقي) عبر siteConfig بمجرد توفره، مع عرض حركي بديل مبهر حالياً."
                  : "Hero stage supports seamless switching to a filmed or AI promotional video via siteConfig whenever ready."}
              </p>
            </div>
          </div>

          {/* Interactive Hero Spotlight Stage */}
          <div className="order-1 lg:order-2 lg:col-span-6">
            <div className="bg-surface border-line-subtle shadow-spotlight relative overflow-hidden rounded-3xl border p-3 sm:p-4">
              <div className="bg-mat relative aspect-[4/4.3] overflow-hidden rounded-2xl sm:aspect-[5/4.8]">
                <AnimatePresence mode="wait">
                  <m.div
                    key={activeSlide.id}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.6, ease: GALLERY_EASE }}
                    className="h-full w-full"
                  >
                    <m.img
                      src={activeSlide.imageUrl}
                      alt={activeSlide.title[lang]}
                      animate={{ scale: [1, 1.04, 1] }}
                      transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
                      className="h-full w-full object-cover"
                    />
                  </m.div>
                </AnimatePresence>

                <div className="from-black/70 via-black/15 to-transparent pointer-events-none absolute inset-0 bg-gradient-to-t" />

                <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-end justify-between gap-3 text-white sm:inset-x-6 sm:bottom-6">
                  <div>
                    <Badge
                      tone="gold"
                      className="mb-2 border-white/20 bg-black/50 text-[#F4F0E6] backdrop-blur-md"
                    >
                      {activeSlide.badge[lang]}
                    </Badge>
                    <h2 className="font-display text-xl font-semibold sm:text-2xl">
                      {activeSlide.title[lang]}
                    </h2>
                    <p className="text-xs text-white/80">{activeSlide.subtitle[lang]}</p>
                  </div>
                  <div className="rounded-xl bg-black/55 px-3.5 py-2 text-end backdrop-blur-md">
                    <span className="tabular-nums-isolate block text-base font-bold text-[#EAB45E]">
                      {formatEgp(activeSlide.priceEgp, lang)}
                    </span>
                    <span className="tabular-nums-isolate text-[11px] text-white/75">
                      {activeSlide.dimensions}
                    </span>
                  </div>
                </div>
              </div>

              {/* Interactive Artwork Switcher */}
              <div className="mt-3 grid grid-cols-3 gap-2">
                {slides.map((slide, index) => {
                  const isActive = index === activeSlideIndex;

                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveSlideIndex(index)}
                      className="hover:bg-mat relative flex cursor-pointer items-center gap-2 rounded-xl p-2 text-start transition-colors"
                    >
                      {isActive && (
                        <m.span
                          layoutId="hero-slide-pill"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          className="border-gold bg-gold-bg absolute inset-0 rounded-xl border"
                        />
                      )}
                      <img
                        src={slide.imageUrl}
                        alt={slide.title[lang]}
                        className="relative z-10 h-9 w-9 shrink-0 rounded-lg object-cover"
                      />
                      <span className="text-ink relative z-10 hidden truncate text-xs font-medium sm:block">
                        {slide.title[lang]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 2. Catalog Artwork Cards Showcase */}
        <section id="catalog-showcase" className="space-y-6">
          <RevealSection>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="text-gold text-xs font-semibold tracking-wider uppercase rtl:tracking-normal">
                  {isRtl ? "تجربة التسوق والتفاعلات" : "Interactive Catalog & Motion"}
                </span>
                <h2 className="font-display text-ink mt-1 text-2xl font-semibold sm:text-4xl">
                  {isRtl
                    ? "بطاقات الأعمال الفنية — قياسية، بخصم، متغيرات، وقطعة فريدة"
                    : "Gallery Cards — Standard, Discounted, Variants & 1-of-1 Tilt"}
                </h2>
              </div>
              <p className="text-ink-muted max-w-md text-xs sm:text-sm">
                {isRtl
                  ? "جرّب التبديل بين الألوان، الإضافة للسلة، المفضلة، أو تحريك الماوس على القطعة الذهبية الفريدة."
                  : "Test variant swatches, favorites, cart drawer, and the 3D spotlight tilt on the 1-of-1 gold artwork."}
              </p>
            </div>
          </RevealSection>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {PREVIEW_ARTWORKS.map((artwork) => (
              <PreviewArtworkCard
                key={artwork.id}
                artwork={artwork}
                lang={lang}
                isFavorite={favoriteIds.includes(artwork.id)}
                onToggleFavorite={handleToggleFavorite}
                onInspect={setInspectedArtwork}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        </section>

        {/* 3. Dual-Theme Palette & Typography Specimen */}
        <section className="grid gap-6 lg:grid-cols-12">
          <RevealSection className="lg:col-span-7">
            <div className="bg-surface border-line-subtle shadow-card h-full rounded-3xl border p-5 sm:p-8">
              <span className="text-gold text-xs font-semibold tracking-wider uppercase rtl:tracking-normal">
                {isRtl ? "نظام الألوان المتوازن" : "Dual-Theme Mineral Tokens"}
              </span>
              <h2 className="font-display text-ink mt-1 text-2xl font-semibold sm:text-3xl">
                {isRtl
                  ? "تباين فني معاير للوضع الفاتح والوضع الداكن"
                  : "Calibrated for Warm Limestone Light & Obsidian Dark"}
              </h2>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {swatches.map((swatch) => (
                  <div
                    key={swatch.name}
                    className="border-line-subtle bg-canvas rounded-2xl border p-3"
                  >
                    <div
                      className={`border-line-subtle h-12 w-full rounded-xl border ${swatch.token}`}
                    />
                    <p className="text-ink mt-2 text-xs font-semibold">{swatch.name}</p>
                    <p className="text-ink-muted tabular-nums-isolate text-[11px]">{swatch.hex}</p>
                  </div>
                ))}
              </div>
            </div>
          </RevealSection>

          <RevealSection className="lg:col-span-5" delay={0.08}>
            <div className="bg-surface border-line-subtle shadow-card flex h-full flex-col justify-between rounded-3xl border p-5 sm:p-8">
              <div>
                <span className="text-gold text-xs font-semibold tracking-wider uppercase rtl:tracking-normal">
                  {isRtl ? "التايبوجرافي ثنائي اللغة" : "Bilingual Typography"}
                </span>
                <p className="font-display text-ink mt-3 text-3xl font-semibold leading-tight">
                  {isRtl
                    ? "خط Amiri للعناوين الفنية و IBM Plex Sans Arabic للواجهات"
                    : "Cormorant Garamond Display & Plus Jakarta Sans UI"}
                </p>
                <p className="text-ink-secondary mt-3 text-sm leading-relaxed">
                  {isRtl
                    ? "أرقام متوازنة للأسعار والعد التنازلي للحجز لضمان ثبات كامل دون اهتزاز في الواجهة."
                    : "Tabular numerals keep EGP pricing and 60-minute checkout timers rock-steady across every breakpoint."}
                </p>
              </div>

              <div className="bg-mat mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4">
                <span className="text-ink-secondary text-xs font-medium">
                  {isRtl ? "مثال تنسيق السعر" : "Tabular EGP Format"}
                </span>
                <span className="text-ink tabular-nums-isolate text-xl font-bold">
                  {formatEgp(4850.5, lang)}
                </span>
              </div>
            </div>
          </RevealSection>
          
        </section>

        {/* 4. Admin Dashboard Preview */}
        <PreviewDashboardSection lang={lang} />
      </main>

      <PreviewCartDrawer
        open={cartOpen}
        lang={lang}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onToggleGiftWrap={handleToggleGiftWrap}
        onRemove={handleRemoveCartItem}
      />

      <PreviewLightbox
        artwork={inspectedArtwork}
        lang={lang}
        onClose={() => setInspectedArtwork(null)}
      />
    </div>
  );
}
