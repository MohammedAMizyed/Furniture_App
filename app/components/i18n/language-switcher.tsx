"use client"

import { setLocale } from "@/i18n/actions"
import { Button } from "@mantine/core"
import { useLocale, useTranslations } from "next-intl"
import { useRouter } from "next/navigation"
import { useTransition } from "react"
import { MdLanguage } from "react-icons/md"

export default function LanguageSwitcher() {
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
