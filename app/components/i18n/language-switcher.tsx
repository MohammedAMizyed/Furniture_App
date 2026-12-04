"use client"

import { setLocale } from "@/i18n/actions"
import { Button } from "@mantine/core"
import { useLocale, useTranslations } from "next-intl"
import { useRouter } from "next/navigation"
import { useTransition } from "react"
import { MdLanguage } from "react-icons/md"

type Props = {
  /** Smaller button for the header; shows a short AR/EN code on phones */
  compact?: boolean
}

export default function LanguageSwitcher({ compact = false }: Props) {
  const locale = useLocale()
  const t = useTranslations("LanguageSwitcher")
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  const nextLocale = locale === "ar" ? "en" : "ar"

  function handleClick() {
    startTransition(async () => {
      await setLocale(nextLocale)
      // Re-render server components with the new cookie value
      router.refresh()
    })
  }

  if (compact)
    return (
      <Button
        onClick={handleClick}
        loading={isPending}
        aria-label={t("ariaLabel")}
        variant="subtle"
        color="dark"
        radius="xl"
        size="compact-sm"
        px={6}
      >
        <span className="flex items-center gap-1">
          <MdLanguage size={20} aria-hidden />
          {/* Short code (AR / EN) below lg, full name from lg up */}
          <span className="lg:hidden font-semibold">{t("short")}</span>
          <span className="hidden lg:inline whitespace-nowrap">{t("label")}</span>
        </span>
      </Button>
    )

  return (
    <Button
      onClick={handleClick}
      loading={isPending}
      aria-label={t("ariaLabel")}
      leftSection={<MdLanguage size={18} />}
      variant="white"
      color="dark"
      radius="xl"
      className="shadow-md"
    >
      {t("label")}
    </Button>
  )
}
