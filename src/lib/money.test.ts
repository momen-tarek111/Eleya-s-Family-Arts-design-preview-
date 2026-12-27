import { describe, expect, it } from "vitest";

import { buildResponsiveSrcSet, transformCloudinaryUrl } from "./cloudinary.js";
import { calculateDiscountPercent, formatEgp } from "./money.js";

describe("money & cloudinary utilities", () => {
  it("formats EGP amounts cleanly in English and Arabic", () => {
    expect(formatEgp(1500, "en")).toBe("EGP 1,500");
    expect(formatEgp(1500.5, "en")).toBe("EGP 1,500.50");
    expect(formatEgp(1500, "ar")).toBe("1,500 ج.م");
    expect(calculateDiscountPercent(1000, 850)).toBe(15);
    expect(calculateDiscountPercent(1000, 1000)).toBe(0);
  });

  it("injects f_auto,q_auto,w_* transforms for Cloudinary URLs and leaves others untouched", () => {
    const cloudUrl = "https://res.cloudinary.com/demo/image/upload/v123/art.jpg";
    const externalUrl = "https://images.unsplash.com/photo-123";

    expect(transformCloudinaryUrl(cloudUrl, { width: 800 })).toBe(
      "https://res.cloudinary.com/demo/image/upload/f_auto,q_auto,w_800,c_limit/v123/art.jpg",
    );
    expect(buildResponsiveSrcSet(cloudUrl, [400, 800])).toContain("400w");
    expect(transformCloudinaryUrl(externalUrl, { width: 800 })).toBe(externalUrl);
    expect(buildResponsiveSrcSet(externalUrl)).toBeUndefined();
  });
});
