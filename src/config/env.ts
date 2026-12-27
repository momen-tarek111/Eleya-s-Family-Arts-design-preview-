import { z } from "zod";

const envSchema = z.object({
  VITE_API_BASE_URL: z
    .string()
    .trim()
    .default("http://localhost:3000")
    .transform((value) => value.replace(/\/+$/, "")),
  VITE_SITE_URL: z
    .string()
    .trim()
    .default("http://localhost:5173")
    .transform((value) => value.replace(/\/+$/, "")),
  VITE_ENABLE_DESIGN_PREVIEW: z
    .enum(["true", "false"])
    .default("false")
    .transform((value) => value === "true"),
  VITE_ALLOW_INDEXING: z
    .enum(["true", "false"])
    .default("false")
    .transform((value) => value === "true"),
});

const parsed = envSchema.safeParse(import.meta.env);

if (!parsed.success) {
  console.error("Invalid frontend environment variables:", parsed.error.flatten().fieldErrors);
  throw new Error("Invalid frontend environment variables");
}

export const env = {
  apiBaseUrl: parsed.data.VITE_API_BASE_URL,
  siteUrl: parsed.data.VITE_SITE_URL,
  enableDesignPreview: parsed.data.VITE_ENABLE_DESIGN_PREVIEW,
  allowIndexing: parsed.data.VITE_ALLOW_INDEXING,
} as const;
