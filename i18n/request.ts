import { getRequestConfig } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "./routing";
import { typoMessages } from "../lib/typo";

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  const messages = (await import(`../messages/${locale}.json`)).default;
  return {
    locale,
    /* La ponctuation française (lib/typo.ts), à ce seul endroit. */
    messages: locale === "fr" ? typoMessages(messages) : messages,
  };
});
