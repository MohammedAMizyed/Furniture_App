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
      <div lang={locale} dir={getDirection(locale)}>
        <div className="fixed bottom-6 inset-e-6 z-50">
          <LanguageSwitcher />
        </div>
        {children}
      </div>
    </NextIntlClientProvider>
  )
}
