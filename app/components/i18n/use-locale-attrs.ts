"use client"
import { useLocale } from "next-intl"
import { getDirection, type Locale } from "@/i18n/config"

/**
 * Mantine renders dropdowns in a portal (outside the dir wrapper), so they
 * need lang/dir passed explicitly to follow the current language.
 */
export function useLocaleAttrs() {
  const locale = useLocale() as Locale
  return { lang: locale, dir: getDirection(locale) }
}
