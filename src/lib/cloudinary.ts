export interface CloudinaryTransformOptions {
  width: number;
  quality?: "auto" | number;
}

/**
 * Injects Cloudinary f_auto,q_auto,w_* parameters into secureUrl so mobile and
 * desktop browsers download optimally sized AVIF/WebP images. Non-Cloudinary URLs
 * (such as local or preview placeholder URLs) pass through unchanged.
 */
export const transformCloudinaryUrl = (
  url: string,
  { width, quality = "auto" }: CloudinaryTransformOptions,
): string => {
  const marker = "/image/upload/";

  if (!url.includes("res.cloudinary.com") || !url.includes(marker)) {
    return url;
  }

  const parts = url.split(marker);

  if (parts.length !== 2 || !parts[0] || !parts[1]) {
    return url;
  }

  return `${parts[0]}${marker}f_auto,q_${String(quality)},w_${String(width)},c_limit/${parts[1]}`;
};

export const buildResponsiveSrcSet = (
  url: string,
  widths: readonly number[] = [400, 800, 1200],
): string | undefined => {
  if (!url.includes("res.cloudinary.com") || !url.includes("/image/upload/")) {
    return undefined;
  }

  return widths.map((w) => `${transformCloudinaryUrl(url, { width: w })} ${String(w)}w`).join(", ");
};
