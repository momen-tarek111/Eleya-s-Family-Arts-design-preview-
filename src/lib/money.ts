export type SupportedLanguage = "en" | "ar";

export const formatEgp = (amount: number, lang: SupportedLanguage = "en"): string => {
  const formattedNumber = new Intl.NumberFormat(lang === "ar" ? "en-EG" : "en-EG", {
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);

  return lang === "ar" ? `${formattedNumber} ج.م` : `EGP ${formattedNumber}`;
};

export const calculateDiscountPercent = (regularPrice: number, finalPrice: number): number => {
  if (regularPrice <= 0 || finalPrice >= regularPrice) {
    return 0;
  }

  return Math.round(((regularPrice - finalPrice) / regularPrice) * 100);
};
