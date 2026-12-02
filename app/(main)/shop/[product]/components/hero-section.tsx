"use client"
import { useLocale, useTranslations } from "next-intl"
import Link from "next/link"
import { MdChevronLeft, MdChevronRight } from "react-icons/md"

// Breadcrumb bar: Home > Shop > product title
export default function HeroSection({ title }: { title?: string }) {
  const t = useTranslations("ProductPage.breadcrumb")
  const locale = useLocale()
  // Points the reading direction: > in English, < in Arabic
  const Chevron = locale === "ar" ? MdChevronLeft : MdChevronRight

  return (
    <div className="bg-[#F9F1E7]">
      <nav
        aria-label="Breadcrumb"
        className="container flex flex-wrap items-center gap-2 py-6 text-[15px] sm:text-[16px]"
      >
        <Link href="/" className="text-[#9F9F9F] hover:text-[#B88E2F]">
          {t("home")}
        </Link>
        <Chevron aria-hidden size={18} />
        <Link href="/shop" className="text-[#9F9F9F] hover:text-[#B88E2F]">
          {t("shop")}
        </Link>
        {title && (
          <>
            <span aria-hidden className="mx-2 h-6 w-px bg-[#9F9F9F]" />
            {/* Product titles come from the API in English */}
            <span dir="auto" aria-current="page" className="font-medium">
              {title}
            </span>
          </>
        )}
      </nav>
    </div>
  )
}
