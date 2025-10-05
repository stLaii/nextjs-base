import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";

import routing from "./routing";

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;
  let messages = {};
  try {
    messages = (await import(`@/messages/${locale}.json`)).default;
  } catch {
    messages = (await import(`@/messages/${routing.defaultLocale}.json`))
      .default;
  }
  console.log(locale);
  return { locale, messages };
});
