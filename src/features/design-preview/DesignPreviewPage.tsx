import { ArrowRight, Globe, Moon, Palette, ShoppingBag, Sparkles, Sun, Video } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

import { BrandLogo } from "../../components/common/BrandLogo.js";
import { RevealSection } from "../../components/motion/RevealSection.js";
import { ScrollProgressBar } from "../../components/motion/ScrollProgressBar.js";
import { Badge } from "../../components/ui/Badge.js";
import { Button } from "../../components/ui/Button.js";
import { siteConfig } from "../../config/site.config.js";
import { cn } from "../../lib/cn.js";
import { formatEgp } from "../../lib/money.js";
import { useUiStore } from "../../store/ui.store.js";
import { PreviewArtworkCard } from "./components/PreviewArtworkCard.js";
import { PreviewCartDrawer, type PreviewCartItem } from "./components/PreviewCartDrawer.js";
import { PreviewDashboardSection } from "./components/PreviewDashboardSection.js";
import { PreviewLightbox } from "./components/PreviewLightbox.js";
import { PREVIEW_ARTWORKS, type PreviewArtwork, type PreviewFilterKey } from "./preview-data.js";

const GALLERY_EASE = [0.22, 1, 0.36, 1] as const;
const FALLBACK_HERO_IMG = "/images/prussian-dusk.svg";

const FILTER_TABS: { key: PreviewFilterKey; label: { en: string; ar: string } }[] = [
  { key: "all", label: { en: "All Works", ar: "كل الأعمال" } },
  { key: "unique", label: { en: "1-of-1 Originals", ar: "قطع فريدة 1/1" } },
  { key: "paintings", label: { en: "Paintings", ar: "لوحات" } },
  { key: "ceramics", label: { en: "Ceramics", ar: "خزف يدوي" } },
];

export function DesignPreviewPage() {
  const { resolvedTheme, lang, toggleTheme, toggleLanguage } = useUiStore();
  const isRtl = lang === "ar";

  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [failedHeroUrl, setFailedHeroUrl] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<PreviewFilterKey>("all");
  const [favoriteIds, setFavoriteIds] = useState<string[]>(["art-unique"]);
  const [inspectedArtwork, setInspectedArtwork] = useState<PreviewArtwork | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<PreviewCartItem[]>([
    {
      key: "art-discounted",
      name: PREVIEW_ARTWORKS[2]!.name,
      imageUrl: PREVIEW_ARTWORKS[2]!.imageUrl,
      unitPrice: PREVIEW_ARTWORKS[2]!.finalPrice,
      quantity: 1,
      isSinglePiece: false,
      giftWrappingAvailable: true,
      giftWrappingFee: 50,
      giftWrappingSelected: true,
    },
  ]);

  const slides = siteConfig.hero.fallbackSlides;
  const activeSlide = slides[activeSlideIndex] ?? slides[0]!;
  const heroImgSrc =
    failedHeroUrl === activeSlide.imageUrl ? FALLBACK_HERO_IMG : activeSlide.imageUrl;
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const visibleArtworks =
    activeFilter === "all"
      ? PREVIEW_ARTWORKS
      : PREVIEW_ARTWORKS.filter((item) => item.filterKey === activeFilter);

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

  const marqueeItems = isRtl
    ? [
        "قطع أصلية موثّقة",
        "إصدارات فريدة 1 من 1",
        "صُنع يدوياً في مصر",
        "دفع آمن عبر XPay",
        "حجز المخزون 60 دقيقة",
        "تغليف هدايا فاخر",
      ]
    : [
        "CERTIFIED ORIGINALS",
        "1-OF-1 COLLECTOR EDITIONS",
        "HANDCRAFTED IN EGYPT",
        "SECURED BY XPAY",
        "60-MIN INVENTORY HOLD",
        "MUSEUM GIFT WRAPPING",
      ];

  const swatches = [
    { name: "Canvas", token: "bg-canvas", hex: resolvedTheme === "dark" ? "#0A0E12" : "#F4F0E8" },
    { name: "Surface", token: "bg-surface", hex: resolvedTheme === "dark" ? "#11171D" : "#FAF8F3" },
    { name: "Mat", token: "bg-mat", hex: resolvedTheme === "dark" ? "#161E25" : "#E7E1D5" },
    { name: "Primary", token: "bg-accent", hex: resolvedTheme === "dark" ? "#E4A84F" : "#1B303D" },
    { name: "Brass Gold", token: "bg-gold", hex: resolvedTheme === "dark" ? "#EAB664" : "#B97214" },
    {
      name: "Terracotta",
      token: "bg-terracotta",
      hex: resolvedTheme === "dark" ? "#E58766" : "#B75330",
    },
    { name: "Verdigris", token: "bg-sage", hex: resolvedTheme === "dark" ? "#75B29F" : "#3B6E5E" },
  ];

  return (
    <div className="bg-canvas text-ink relative min-h-dvh transition-colors duration-300">
      <title>
        {isRtl ? "معاينة التصميم | إلياس جاليري" : "Design System Preview | Eleya's Family Arts"}
      </title>
      <meta name="robots" content="noindex, nofollow" />

      {/* Tactile Archival Plaster & Paper Grain Overlay */}
      <div aria-hidden="true" className="gallery-grain pointer-events-none fixed inset-0 z-30" />

      {/* Scroll Progress Thread */}
      <ScrollProgressBar />

      {/* Sleek ~60px Sticky Atelier Bar */}
      <header className="bg-glass border-line-subtle sticky top-0 z-40 border-b backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 px-4 py-2.5 sm:px-6 lg:px-10">
          <div className="flex items-center gap-3">
            <BrandLogo variant="horizontal" />
            <Badge tone="gold" className="hidden sm:inline-flex">
              <Palette className="h-3 w-3" />
              {isRtl ? "معاينة التصميم" : "Atelier Showcase"}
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

      <main className="relative z-10">
        {/* 1. Asymmetric Exhibition Hero */}
        <section className="relative mx-auto max-w-[1440px] px-4 pt-8 pb-12 sm:px-6 sm:pt-12 sm:pb-16 lg:px-10 lg:pt-14">
          {/* Dark Mode Ambient Gallery Track-Light Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 end-1/4 hidden h-[420px] w-[420px] rounded-full bg-radial from-[#E4A84F]/14 via-transparent to-transparent blur-2xl dark:block"
          />

          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="order-2 space-y-6 lg:order-1 lg:col-span-6">
              <m.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: GALLERY_EASE }}
              >
                <div className="flex flex-wrap items-center gap-3">
                  <Badge tone="gold">
                    <Sparkles className="h-3.5 w-3.5" />
                    {isRtl ? "المعرض الرقمي · القاهرة" : "DIGITAL EXHIBITION · CAIRO"}
                  </Badge>
                  <span className="text-ink-muted tabular-nums-isolate text-xs font-medium tracking-[0.2em]">
                    0{activeSlideIndex + 1} / 0{slides.length}
                  </span>
                </div>

                <h1
                  className="font-display text-ink mt-5 font-semibold tracking-tight rtl:tracking-normal"
                  style={{
                    fontSize: "clamp(2.3rem, 4.6vw + 0.9rem, 4.5rem)",
                    lineHeight: isRtl ? 1.25 : 1.04,
                  }}
                >
                  {isRtl ? (
                    <>
                      أعمال فنية أصلية <span className="text-gold italic">تُخلّد حضورها</span> في
                      مساحتك
                    </>
                  ) : (
                    <>
                      Collector Artworks <span className="text-gold italic">Framed</span> for Living
                      Spaces
                    </>
                  )}
                </h1>

                <p className="text-ink-secondary mt-5 max-w-xl text-sm leading-relaxed sm:text-base">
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
                    <span>{isRtl ? "دخول صالة العرض" : "Enter the Salon"}</span>
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                  </Button>
                  <Button
                    variant="secondary"
                    size="lg"
                    onClick={() => setInspectedArtwork(PREVIEW_ARTWORKS[0]!)}
                  >
                    <span>{isRtl ? "معاينة قطعة 1/1 على الحائط" : "Preview 1-of-1 on Wall"}</span>
                  </Button>
                </div>
              </m.div>

              {/* Editorial Video-Ready Footnote */}
              <div className="border-line-subtle bg-surface flex items-center gap-3 rounded-[3px] border p-3.5 text-xs">
                <div className="bg-terracotta-bg text-terracotta flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px]">
                  <Video className="h-4 w-4" />
                </div>
                <p className="text-ink-secondary">
                  {isRtl
                    ? "هذه الواجهة تدعم التبديل الفوري إلى فيديو تعريفي (تصوير أو AI) عبر siteConfig بمجرد إضافته."
                    : "Hero stage supports seamless switching to a filmed or AI video reel via siteConfig whenever supplied."}
                </p>
              </div>
            </div>

            {/* Museum-Framed Hero Spotlight Plate */}
            <div className="order-1 lg:order-2 lg:col-span-6">
              <div className="bg-surface border-line-subtle shadow-spotlight rounded-[3px] border p-3 sm:p-4">
                <div className="bg-mat border-line-subtle relative aspect-[4/4.2] overflow-hidden border p-2.5 sm:aspect-[5/4.7] sm:p-3.5">
                  <div className="relative h-full w-full overflow-hidden border border-black/15">
                    <AnimatePresence mode="wait">
                      <m.div
                        key={activeSlide.id}
                        initial={{ opacity: 0, scale: 1.04 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.55, ease: GALLERY_EASE }}
                        className="h-full w-full"
                      >
                        <m.img
                          src={heroImgSrc}
                          alt={activeSlide.title[lang]}
                          onError={() => setFailedHeroUrl(activeSlide.imageUrl)}
                          animate={{ scale: [1, 1.04, 1] }}
                          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
                          className="h-full w-full object-cover"
                        />
                      </m.div>
                    </AnimatePresence>

                    <div className="from-black/75 via-black/15 to-transparent pointer-events-none absolute inset-0 bg-gradient-to-t" />

                    <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-end justify-between gap-3 text-white sm:inset-x-6 sm:bottom-6">
                      <div>
                        <Badge
                          tone="gold"
                          className="mb-2 border-white/25 bg-black/55 text-[#F3EFE4] backdrop-blur-md"
                        >
                          {activeSlide.badge[lang]}
                        </Badge>
                        <h2 className="font-display text-xl font-semibold sm:text-2xl">
                          {activeSlide.title[lang]}
                        </h2>
                        <p className="text-xs text-white/80">{activeSlide.subtitle[lang]}</p>
                      </div>
                      <div className="rounded-[3px] border border-white/15 bg-black/60 px-3.5 py-2 text-end backdrop-blur-md">
                        <span className="tabular-nums-isolate block text-base font-bold text-[#EAB664]">
                          {formatEgp(activeSlide.priceEgp, lang)}
                        </span>
                        <span className="tabular-nums-isolate text-[11px] text-white/75">
                          {activeSlide.dimensions}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Slide Switcher */}
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {slides.map((slide, index) => {
                    const isActive = index === activeSlideIndex;

                    return (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => setActiveSlideIndex(index)}
                        className="hover:bg-mat relative flex cursor-pointer items-center gap-2 rounded-[3px] p-2 text-start transition-colors"
                      >
                        {isActive && (
                          <m.span
                            layoutId="hero-slide-pill"
                            transition={{ type: "spring", stiffness: 380, damping: 32 }}
                            className="border-gold bg-gold-bg absolute inset-0 rounded-[3px] border"
                          />
                        )}
                        <img
                          src={slide.imageUrl}
                          alt={slide.title[lang]}
                          className="relative z-10 h-9 w-9 shrink-0 rounded-[2px] object-cover"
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
          </div>
        </section>

        {/* Continuous Editorial Gallery Ticker */}
        <div
          dir="ltr"
          className="border-line-subtle bg-surface text-ink-secondary overflow-hidden border-y py-3"
        >
          <div className="animate-gallery-marquee items-center gap-8 text-xs font-semibold tracking-[0.2em] uppercase">
            {[...marqueeItems, ...marqueeItems].map((text, idx) => (
              <span
                key={`${text}-${String(idx)}`}
                className="inline-flex shrink-0 items-center gap-8"
              >
                <span>{text}</span>
                <span className="bg-gold h-1.5 w-1.5 rotate-45" />
              </span>
            ))}
          </div>
        </div>

        <div className="mx-auto max-w-[1440px] space-y-16 px-4 py-12 sm:space-y-24 sm:px-6 sm:py-16 lg:px-10">
          {/* 2. Asymmetrical Curated Salon */}
          <section id="catalog-showcase" className="space-y-8">
            <RevealSection>
              <div className="border-line-subtle flex flex-col justify-between gap-5 border-b pb-6 md:flex-row md:items-end">
                <div>
                  <span className="text-gold text-xs font-semibold tracking-[0.16em] uppercase rtl:tracking-normal">
                    {isRtl ? "صالة العرض التفاعلية" : "CURATED EXHIBITION SALON"}
                  </span>
                  <h2 className="font-display text-ink mt-1.5 text-2xl font-semibold sm:text-4xl">
                    {isRtl
                      ? "تخطيط غير متماثل يبرز تفرد كل قطعة فنية"
                      : "Asymmetrical Plates Built Around Each Artwork"}
                  </h2>
                </div>

                {/* Morphing Filter Tabs */}
                <div className="border-line-subtle bg-surface inline-flex flex-wrap gap-1 rounded-full border p-1">
                  {FILTER_TABS.map((tab) => {
                    const active = activeFilter === tab.key;

                    return (
                      <button
                        key={tab.key}
                        type="button"
                        onClick={() => setActiveFilter(tab.key)}
                        className={cn(
                          "relative cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-sm",
                          active ? "text-on-accent" : "text-ink-secondary hover:text-ink",
                        )}
                      >
                        {active && (
                          <m.span
                            layoutId="salon-filter-pill"
                            transition={{ type: "spring", stiffness: 400, damping: 32 }}
                            className="bg-accent absolute inset-0 rounded-full"
                          />
                        )}
                        <span className="relative z-10">{tab.label[lang]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </RevealSection>

            <m.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {visibleArtworks.map((artwork, index) => {
                  const isFeatured =
                    artwork.isSinglePiece &&
                    (activeFilter === "all" || activeFilter === "unique") &&
                    index === 0;

                  return (
                    <m.div
                      key={artwork.id}
                      layout
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.35, ease: GALLERY_EASE }}
                      className={cn(isFeatured && "md:col-span-2")}
                    >
                      <PreviewArtworkCard
                        artwork={artwork}
                        lang={lang}
                        featured={isFeatured}
                        isFavorite={favoriteIds.includes(artwork.id)}
                        onToggleFavorite={handleToggleFavorite}
                        onInspect={setInspectedArtwork}
                        onAddToCart={handleAddToCart}
                      />
                    </m.div>
                  );
                })}
              </AnimatePresence>
            </m.div>
          </section>

          {/* 3. Brand Lockup, Dual-Theme Swatches & Typography Specimen */}
          <section className="grid gap-6 lg:grid-cols-12">
            <RevealSection className="lg:col-span-7">
              <div className="bg-surface border-line-subtle shadow-card h-full rounded-[3px] border p-5 sm:p-8">
                <span className="text-gold text-xs font-semibold tracking-[0.16em] uppercase rtl:tracking-normal">
                  {isRtl
                    ? "نظام الألوان وهوية المعرض"
                    : "BRAND LOCKUP & TRAVERTINE/OBSIDIAN TOKENS"}
                </span>
                <h2 className="font-display text-ink mt-1.5 text-2xl font-semibold sm:text-3xl">
                  {isRtl
                    ? "تباين فني معاير للوضعين الفاتح والداكن"
                    : "Calibrated for Limestone Light & Nocturnal Obsidian"}
                </h2>

                <div className="border-line-subtle bg-canvas mt-5 flex justify-center rounded-[3px] border py-6">
                  <BrandLogo variant="stacked" />
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {swatches.map((swatch) => (
                    <div
                      key={swatch.name}
                      className="border-line-subtle bg-canvas rounded-[3px] border p-2.5"
                    >
                      <div
                        className={`border-line-subtle h-10 w-full rounded-[2px] border ${swatch.token}`}
                      />
                      <p className="text-ink mt-2 text-xs font-semibold">{swatch.name}</p>
                      <p className="text-ink-muted tabular-nums-isolate text-[11px]">
                        {swatch.hex}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </RevealSection>

            <RevealSection className="lg:col-span-5" delay={0.08}>
              <div className="bg-surface border-line-subtle shadow-card flex h-full flex-col justify-between rounded-[3px] border p-5 sm:p-8">
                <div>
                  <span className="text-gold text-xs font-semibold tracking-[0.16em] uppercase rtl:tracking-normal">
                    {isRtl ? "التايبوجرافي ثنائي اللغة" : "BILINGUAL TYPOGRAPHY"}
                  </span>
                  <p className="font-display text-ink mt-3 text-3xl font-semibold leading-tight">
                    {isRtl
                      ? "خط Amiri للعناوين الفنية و IBM Plex Sans Arabic للواجهات"
                      : "Cormorant Garamond Display & Plus Jakarta Sans UI"}
                  </p>
                  <p className="text-ink-secondary mt-3 text-sm leading-relaxed">
                    {isRtl
                      ? "أرقام متوازنة للأسعار والعد التنازلي للحجز، مع خصائص CSS منطقية كاملة تضمن سلاسة RTL و LTR على كل الأجهزة."
                      : "Tabular numerals and strict CSS logical properties keep prices, timers, and gallery grids razor-sharp in both English and Arabic."}
                  </p>
                </div>

                <div className="border-line-subtle bg-mat mt-6 flex flex-wrap items-center justify-between gap-3 rounded-[3px] border p-4">
                  <span className="text-ink-secondary text-xs font-medium">
                    {isRtl ? "مثال تنسيق السعر" : "Tabular EGP Format"}
                  </span>
                  <span className="text-ink tabular-nums-isolate text-xl font-bold">
                    {formatEgp(5400, lang)}
                  </span>
                </div>
              </div>
            </RevealSection>
          </section>

          {/* 4. Admin Dashboard Preview */}
          <PreviewDashboardSection lang={lang} />
        </div>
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
        onAddToCart={(artwork) => handleAddToCart(artwork)}
      />
    </div>
  );
}
