"use client"
import Image from "next/image"
import bgImg from "../../../public/altBg.svg"
import logo from "../../../public/Meubel House_Logos-05.svg"
import { usePathname } from "next/navigation"
import { useLocale, useTranslations } from "next-intl"
import { MdChevronLeft, MdChevronRight } from "react-icons/md"

import Link from "next/link"

// Routes that have a translated title under PageBanner.titles
const titledRoutes = [
  "shop",
  "about",
  "contact",
  "cart",
  "favorite",
  "my-page",
] as const
type TitledRoute = (typeof titledRoutes)[number]

function isTitledRoute(value: string): value is TitledRoute {
  return titledRoutes.includes(value as TitledRoute)
}

export default function LandingBanner() {
  const t = useTranslations("PageBanner")
  const locale = useLocale()
  const location = usePathname()
  const segment = location.split("/")[1] ?? ""

  // Unknown routes fall back to the old behaviour: the path, capitalized
  const title = isTitledRoute(segment)
    ? t(`titles.${segment}`)
    : segment.charAt(0).toUpperCase() + segment.slice(1)

  return (
    <div className="select-none overflow-hidden relative w-full max-h-79 h-full">
      <Image
        className="h-[150px] sm:h-full w-full object-cover"
        src={bgImg}
        alt=""
      />
      <div className=" absolute top-1/2 left-1/2 -translate-1/2">
        <Image className=" m-auto" src={logo} alt="" />
        <h1 className=" text-center font-bold  text-[25px] sm:text-[48px]  ">
          {title}
        </h1>
        <div className="flex justify-center items-center gap-1">
          <Link href={"/"} className="text-[16px] font-medium">
            {t("home")}
          </Link>
          {/* Points the reading direction: > in English, < in Arabic */}
          {locale === "ar" ? (
            <MdChevronLeft aria-hidden size={20} />
          ) : (
            <MdChevronRight aria-hidden size={20} />
          )}
          <span className="text-[16px] font-light">{title}</span>
        </div>
      </div>
    </div>
  )
}
