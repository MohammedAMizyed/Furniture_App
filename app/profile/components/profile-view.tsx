"use client"
import { useMe } from "@/hooks/auth/useMe"
import { Button } from "@mantine/core"
import { useTranslations } from "next-intl"
import Link from "next/link"
import LanguageSwitcher from "@/app/components/i18n/language-switcher"
import Header from "./header"
import Footer from "./footer"

export default function ProfileView() {
  const t = useTranslations("ProfilePage")
  const { data, isLoading, isError, error } = useMe()

  if (isLoading)
    return (
      <div className="flex justify-center items-center h-screen font-bold text-4xl animate-pulse">
        {t("loading")}
      </div>
    )
  if (isError)
    return (
      <div className="flex justify-center items-center h-screen font-bold text-3xl animate-pulse">
        {t("error", { message: error?.message ?? "" })}
      </div>
    )
  if (!data)
    return (
      <div className="font-bold flex justify-center items-center text-4xl h-screen">
        {t("empty")}
      </div>
    )
  return (
    // Full-width dark background; the container only limits the content width
    <div className="min-h-screen bg-[#0b0f19]">
      <div className="container py-6 sm:py-10">
        <div className="flex justify-end items-center gap-3 mb-4">
          {/* Full (white) switcher: the compact one is dark-on-dark here */}
          <LanguageSwitcher />
          <Button component={Link} href="/" variant="outline" c="white">
            {t("home")}
          </Button>
        </div>
        <Header data={data} />
        <Footer data={data} />
      </div>
    </div>
  )
}
