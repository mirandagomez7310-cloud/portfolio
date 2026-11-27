import { NextResponse, type NextRequest } from "next/server";
import { isLocale, type Locale } from "./i18n/locale";

function preferredLocale(header: string): Locale {
  const preferences = header.toLowerCase().split(",").map((entry) => {
    const [tag, ...parameters] = entry.trim().split(";");
    const quality = parameters.map((part) => part.trim()).find((part) => part.startsWith("q="));
    return { tag: tag.split("-")[0], weight: quality === undefined ? 1 : Number(quality.slice(2)) };
  });
  return preferences
    .filter(({ weight }) => weight > 0 && weight <= 1)
    .sort((a, b) => b.weight - a.weight)
    .map(({ tag }) => tag)
    .find(isLocale) ?? "en";
}

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  if (isLocale(url.pathname.split("/")[1])) return NextResponse.next();
  const locale = preferredLocale(request.headers.get("accept-language") ?? "");
  url.pathname = "/" + locale + (url.pathname === "/" ? "" : url.pathname);
  const response = NextResponse.redirect(url);
  response.headers.set("Vary", "Accept-Language");
  return response;
}

export const config = {
  matcher: ["/((?!_next/|api/|.*\\.[^/]+$).*)"],
};
