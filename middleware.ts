import { NextRequest, NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";

import routing from "@/i18n/routing";

import { CONFIG } from "./config";
import { detectLocale } from "./utils/detectLocale";

const DEFAULT_PATH = CONFIG.paths.languagePaths.vi;
const LOCALES = CONFIG.languages.supportedLanguages;

export const middleware = (request: NextRequest) => {
  const { pathname } = request.nextUrl;
  if (pathname === "/") {
    return NextResponse.redirect(new URL(DEFAULT_PATH, request.url));
  }

  const isMissingLocale = LOCALES.every(
    (locale) => !pathname.startsWith(`/${locale}`) && pathname !== `${locale}`
  );

  if (isMissingLocale) {
    const locale = detectLocale(request);
    return NextResponse.redirect(new URL(`/${locale}${pathname}`, request.url));
  }
  return createMiddleware(routing)(request);
};

export const config = {
  matcher: [
    "/(vi|en)/:path*",
    "/((?!api|_next|.*\\..*|favicon.ico|robots.txt|sitemap.xml).*)",
  ],
};
