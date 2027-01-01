export type PreviewFilterKey = "all" | "unique" | "paintings" | "ceramics";

export interface PreviewVariant {
  id: string;
  color: { en: string; ar: string; code: string };
  size: { en: string; ar: string };
  price: number;
  isAvailable: boolean;
}

export interface PreviewArtwork {
  id: string;
  plateNumber: string;
  filterKey: Exclude<PreviewFilterKey, "all">;
  name: { en: string; ar: string };
  category: { en: string; ar: string };
  medium: { en: string; ar: string };
  description: { en: string; ar: string };
  dimensions: string;
  imageUrl: string;
  price: number;
  finalPrice: number;
  discountPercent?: number;
  isSinglePiece: boolean;
  availability: "IN_STOCK" | "OUT_OF_STOCK";
  giftWrapping: { isAvailable: boolean; fee: number };
  ratingAverage: number;
  ratingCount: number;
  variants?: PreviewVariant[];
}

export const PREVIEW_ARTWORKS: PreviewArtwork[] = [
  {
    id: "art-unique",
    plateNumber: "01",
    filterKey: "unique",
    name: { en: "Nocturnal Nile Gold (1/1)", ar: "ذهب النيل الليلي (قطعة وحيدة)" },
    category: { en: "Collector Originals", ar: "مقتنيات نادرة" },
    medium: {
      en: "24k Gold Leaf & Prussian Oil on Linen",
      ar: "ورق ذهب وألوان زيتية على كتان بلجيكي",
    },
    description: {
      en: "A singular monumental canvas balancing midnight Prussian stillness against hand-gilded ochre light. Accompanied by signed gallery provenance.",
      ar: "لوحة أصلية وحيدة توازن بين هدوء الأزرق البروسي الليلي وبريق الأوكر المذهّب يدوياً، مرفقة بشهادة أصالة موقعة من المعرض.",
    },
    dimensions: "100 × 130 cm",
    imageUrl:
      "https://images.unsplash.com/photo-1577720580479-7d839d829c73?auto=format&fit=crop&w=1100&q=85",
    price: 5400,
    finalPrice: 5400,
    isSinglePiece: true,
    availability: "IN_STOCK",
    giftWrapping: { isAvailable: true, fee: 120 },
    ratingAverage: 5,
    ratingCount: 3,
  },
  {
    id: "art-standard",
    plateNumber: "02",
    filterKey: "paintings",
    name: { en: "Cairo Morning Reflections", ar: "انعكاسات صباح القاهرة" },
    category: { en: "Oil Paintings", ar: "لوحات زيتية" },
    medium: { en: "Oil on Stretched Canvas", ar: "ألوان زيتية على كانفاس مشدود" },
    description: {
      en: "Layered palette-knife oil painting capturing warm dawn light across limestone facades.",
      ar: "لوحة زيتية منفذة بسكين الرسم تلتقط إشراقة الفجر الدافئة على الحجر الجيري.",
    },
    dimensions: "80 × 100 cm",
    imageUrl:
      "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=900&q=85",
    price: 2400,
    finalPrice: 2400,
    isSinglePiece: false,
    availability: "IN_STOCK",
    giftWrapping: { isAvailable: true, fee: 50 },
    ratingAverage: 4.9,
    ratingCount: 14,
  },
  {
    id: "art-discounted",
    plateNumber: "03",
    filterKey: "paintings",
    name: { en: "Terracotta Geometry II", ar: "هندسة الطين المحروق ٢" },
    category: { en: "Modern Abstracts", ar: "تجريد حديث" },
    medium: { en: "Mineral Pigments & Plaster on Wood", ar: "أصباغ معدنية وجص بارز على لوح خشب" },
    description: {
      en: "Architectural earth-mineral composition uniting terracotta warmth, ochre, and deep slate.",
      ar: "تكوين هندسي من الأصباغ المعدنية يجمع دفء الطين المحروق بالأوكر والكحلي العميق.",
    },
    dimensions: "60 × 90 cm",
    imageUrl: "/images/terracotta-geometry.svg",
    price: 2000,
    finalPrice: 1700,
    discountPercent: 15,
    isSinglePiece: false,
    availability: "IN_STOCK",
    giftWrapping: { isAvailable: true, fee: 50 },
    ratingAverage: 4.8,
    ratingCount: 9,
  },
  {
    id: "art-variants",
    plateNumber: "04",
    filterKey: "ceramics",
    name: { en: "Glazed Mineral Vessel", ar: "إناء معدني مزجّج يدوياً" },
    category: { en: "Handcrafted Ceramics", ar: "خزف يدوي" },
    medium: { en: "Wheel-Thrown Stoneware", ar: "خزف حجري مشكّل يدوياً" },
    description: {
      en: "Sculptural vessel finished in matte mineral glazes—select size and finish below.",
      ar: "تحفة خزفية بطلاء معدني مطفأ، اختر اللون والمقاس المناسب لمساحتك.",
    },
    dimensions: "32 × 20 cm",
    imageUrl:
      "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=900&q=85",
    price: 950,
    finalPrice: 950,
    isSinglePiece: false,
    availability: "IN_STOCK",
    giftWrapping: { isAvailable: false, fee: 0 },
    ratingAverage: 4.7,
    ratingCount: 6,
    variants: [
      {
        id: "v-sage",
        color: { en: "Verdigris Sage", ar: "أخضر زنجاري", code: "#669A8A" },
        size: { en: "Medium", ar: "متوسط" },
        price: 950,
        isAvailable: true,
      },
      {
        id: "v-slate",
        color: { en: "Prussian Slate", ar: "كحلي داكن", code: "#1D323E" },
        size: { en: "Large", ar: "كبير" },
        price: 1250,
        isAvailable: true,
      },
      {
        id: "v-ochre",
        color: { en: "Ochre Gold", ar: "ذهبي أوكر", code: "#DF9F42" },
        size: { en: "Collector", ar: "خاص" },
        price: 1450,
        isAvailable: false,
      },
    ],
  },
];

export const PREVIEW_SHIPPING_GOVERNORATES = [
  { code: "CAIRO", name: { en: "Cairo", ar: "القاهرة" }, fee: 75 },
  { code: "GIZA", name: { en: "Giza", ar: "الجيزة" }, fee: 80 },
  { code: "ALEXANDRIA", name: { en: "Alexandria", ar: "الإسكندرية" }, fee: 95 },
  { code: "LUXOR", name: { en: "Luxor", ar: "الأقصر" }, fee: 120 },
] as const;

export const PREVIEW_REVENUE_SERIES = [
  { labelEn: "Jul", labelAr: "يوليو", revenue: 18400, orders: 14 },
  { labelEn: "Aug", labelAr: "أغسطس", revenue: 24200, orders: 19 },
  { labelEn: "Sep", labelAr: "سبتمبر", revenue: 21800, orders: 17 },
  { labelEn: "Oct", labelAr: "أكتوبر", revenue: 31500, orders: 24 },
  { labelEn: "Nov", labelAr: "نوفمبر", revenue: 38900, orders: 29 },
  { labelEn: "Dec", labelAr: "ديسمبر", revenue: 46750, orders: 36 },
];
