import type { Locale } from "@/lib/i18n";

export const contact = "hurrelltomas.dev@gmail.com";
export const subscriptions = "https://play.google.com/store/account/subscriptions";

export function watrPaths(lang: Locale) {
  const suffix = lang === "es" ? "/es" : "";
  return {
    home: "/watr" + suffix,
    policy: "/watr/privacy-policy" + suffix,
    deletion: "/watr/delete-account" + suffix,
  };
}
