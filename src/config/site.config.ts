export interface HeroSlide {
  id: string;
  imageUrl: string;
  title: { en: string; ar: string };
  subtitle: { en: string; ar: string };
  badge: { en: string; ar: string };
  priceEgp: number;
  dimensions: string;
}

export const siteConfig = {
  brand: {
    name: {
      en: "Eleya's Family Arts",
      ar: "إلياس جاليري",
    },
    shortMark: "Eleya's",
    tagline: {
      en: "Original Canvases, Handcrafted Objects & One-of-a-Kind Artworks",
      ar: "لوحات أصلية، أعمال يدوية، وقطع فنية فريدة",
    },
  },
  hero: {
    // Switch to "video" whenever an official or AI-generated promotional video URL is supplied.
    mode: "showcase" as "showcase" | "video",
    videoUrl: "",
    posterUrl:
      "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1400&q=85",
    fallbackSlides: [
      {
        id: "spotlight-1",
        imageUrl:
          "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1100&q=85",
        title: { en: "Ochre Horizon No. IV", ar: "أفق الأوكر – اللوحة الرابعة" },
        subtitle: {
          en: "Oil & mineral pigment on gallery-grade linen",
          ar: "ألوان زيتية وأصباغ معدنية على قماش كتان فاخر",
        },
        badge: { en: "1 of 1 Unique", ar: "قطعة فريدة 1 من 1" },
        priceEgp: 4800,
        dimensions: "90 × 120 cm",
      },
        {
        id: "spotlight-2",
        imageUrl: "/images/prussian-dusk.svg",
        title: { en: "Prussian Dusk Study", ar: "دراسة الغسق البروسي" },
        subtitle: {
          en: "Textured impasto palette-knife composition",
          ar: "تكوين بارز بسكين الرسم على لوح مشدود",
        },
        badge: { en: "New Arrival", ar: "وصل حديثاً" },
        priceEgp: 3200,
        dimensions: "70 × 100 cm",
      },
      {
        id: "spotlight-3",
        imageUrl:
          "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=1100&q=85",
        title: { en: "Terracotta & Verdigris Vessel", ar: "إناء الطين والزنجار اليدوي" },
        subtitle: {
          en: "Wheel-thrown stoneware with mineral glaze",
          ar: "خزف مشكّل يدوياً بطلاء معدني مطفأ",
        },
        badge: { en: "Handcrafted", ar: "صناعة يدوية" },
        priceEgp: 1450,
        dimensions: "28 × 18 cm",
      },
    ] satisfies HeroSlide[],
  },
  about: {
    en: "An Egyptian family art house curating original paintings, sculptural ceramics, and singular collector pieces crafted to anchor contemporary spaces.",
    ar: "دار فن مصرية عائلية تقدم لوحات أصلية وأعمالاً خزفية ومنحوتات يدوية وقطعاً فريدة مصممة لتمنح مساحتك حضوراً فنياً خالداً.",
  },
  contact: {
    email: "hello@eleyasfamilyarts.com",
    phone: "+20 100 000 0000",
    address: { en: "Cairo, Egypt", ar: "القاهرة، مصر" },
  },
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    tiktok: "",
  },
} as const;
