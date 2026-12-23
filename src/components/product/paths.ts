import type { Locale } from "@/lib/i18n";

export const contact = "hurrelltomas.dev@gmail.com";
export const subscriptions = "https://play.google.com/store/account/subscriptions";

export const products = {
  watr: { name: "Watr", icon: "watr-icon.svg", cover: "cover-google.jpg" },
  chatshelf: { name: "ChatShelf", icon: "icon.svg", cover: "cover.webp" },
  "request-recon": { name: "Request Recon", icon: "icon.png", cover: "cover.webp" },
};
export type Product = keyof typeof products;

export function productPaths(product: Product, lang: Locale) {
  const base = "/" + product;
  const suffix = lang === "es" ? "/es" : "";
  return {
    home: base + suffix,
    policy: base + "/privacy-policy" + suffix,
    deletion: base + "/delete-account" + suffix,
  };
}
