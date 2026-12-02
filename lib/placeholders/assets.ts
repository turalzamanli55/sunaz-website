export const HERO_IMAGES = [
  "/placeholders/hero/hero-1.jpg",
  "/placeholders/hero/hero-2.jpg",
  "/placeholders/hero/hero-3.jpg",
  "/placeholders/hero/hero-4.jpg",
] as const;

export const HERO_VIDEO = "/placeholders/hero/hero-video.mp4";

export const FACILITY_IMAGES = {
  baku: [
    "/placeholders/facilities/baku-1.jpg",
    "/placeholders/facilities/baku-2.jpg",
    "/placeholders/facilities/baku-3.jpg",
  ],
  lerik: [
    "/placeholders/facilities/lerik-1.jpg",
    "/placeholders/facilities/lerik-2.jpg",
    "/placeholders/facilities/lerik-3.jpg",
  ],
} as const;

const PRODUCT_IMAGE_FILES: Record<string, string> = {
  "whole-chicken": "sunaz-chilled-product.jpg",
  "premium-whole-chicken": "sunaz-frozen-product.jpg",
  "slow-growing-chicken": "sunaz-chilled-product.jpg",
  "slow-cooking-frozen-chicken": "sunaz-frozen-product.jpg",
  "fast-cooking-chicken": "toyuq-sorbaliq.PNG",
  "chicken-fillet": "toyuq-filesi.PNG",
  drumsticks: "toyuq-buddibi.PNG",
  thighs: "toyuq-budu.PNG",
  wings: "toyuq-qanadlari.PNG",
  "mid-joint-wings": "toyuq-qanaduclari.PNG",
  "chicken-feet": "Toyuq-ayaqlari.PNG",
  "chicken-paws": "toyuq-petenekleri.PNG",
  liver: "toyuq-ciyeri.PNG",
  heart: "toyuq-urekleri.PNG",
};

const PRODUCT_IMAGE_FALLBACK = "sunaz-chilled-product.jpg";

export function getProductImage(slug: string): string {
  const file = PRODUCT_IMAGE_FILES[slug] ?? PRODUCT_IMAGE_FALLBACK;
  return `/placeholders/products/${file}`;
}
