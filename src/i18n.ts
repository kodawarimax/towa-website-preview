import { getRequestConfig } from "next-intl/server";

const locales = ["ja", "en"] as const;
type Locale = (typeof locales)[number];

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = ((await requestLocale) ?? "ja") as Locale;
  if (!locales.includes(locale)) locale = "ja";

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});
