import { cookies, headers } from "next/headers";
import { detectLocale, LOCALE_COOKIE, type Locale } from "./copy";

export async function getRequestLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  const saved = cookieStore.get(LOCALE_COOKIE)?.value;
  if (saved === "pt" || saved === "en") return saved;

  const headerStore = await headers();
  return detectLocale(headerStore.get("accept-language"));
}
