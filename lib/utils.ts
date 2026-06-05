import { BRAND } from "./brand";

/** Tiny classnames joiner (no clsx dependency). */
export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

/** Format a number as Rwandan Francs, e.g. 24500 -> "RWF 24,500". */
export function formatRWF(amount: number): string {
  return `${BRAND.currency} ${new Intl.NumberFormat(BRAND.currencyLocale).format(
    Math.round(amount),
  )}`;
}

/** Build a wa.me deep link with a pre-filled message. */
export function whatsappLink(message: string, phone = BRAND.whatsapp): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
