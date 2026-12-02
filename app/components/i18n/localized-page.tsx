import { getDirection, type Locale } from "@/i18n/config"
import { NextIntlClientProvider } from "next-intl"
import { getLocale } from "next-intl/server"
import LanguageSwitcher from "./language-switcher"

/**
 * Wraps the translated part of a page. lang/dir are set on this wrapper only,
 * so the shared header/footer and untranslated pages stay LTR English.
 */
export default async function LocalizedPage({
  children,
}: {
  children: React.ReactNode
}) {
  const locale = (await getLocale()) as Locale

  return (
    <NextIntlClientProvider>
      {/*
        flow-root stops the first section's top margin from collapsing through
        this wrapper, so the switcher always sits inside the page's top edge.
      */}
      <div lang={locale} dir={getDirection(locale)} className="relative flow-root">
        {/*
          Not `fixed` to a screen corner on purpose: hosting/dev widgets
          (Netlify badge, React Query devtools, Next.js indicator) live in the
          bottom corners and were covering it, especially on phones.
        */}
        <div className="absolute top-4 z-30 ltr:right-4 rtl:left-4 sm:top-6 sm:ltr:right-6 sm:rtl:left-6">
          <LanguageSwitcher />
        </div>
        {children}
      </div>
    </NextIntlClientProvider>
  )
}
