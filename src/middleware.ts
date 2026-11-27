import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { detectLocale, LOCALE_COOKIE } from "./i18n/copy";

export function middleware(request: NextRequest) {
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  if (saved === "pt" || saved === "en") {
    return NextResponse.next();
  }

  const response = NextResponse.next();
  response.cookies.set(LOCALE_COOKIE, detectLocale(request.headers.get("accept-language")), {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|images|fonts|favicon.ico|.*\\..*).*)"],
};
