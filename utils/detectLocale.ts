import { match as matchLocale } from "@formatjs/intl-localematcher";
import Negotiator from "negotiator";
import { NextRequest } from "next/server";

import { CONFIG } from "@/config";

export const detectLocale = (request: NextRequest): string => {
  const headers: Record<string, string> = {};
  request.headers.forEach((value, key) => {
    headers[key] = value;
  });
  const languages = new Negotiator({ headers }).languages();
  return matchLocale(
    languages,
    CONFIG.languages.supportedLanguages,
    CONFIG.languages.defaultLanguage
  );
};
