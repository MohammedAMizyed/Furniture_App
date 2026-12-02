"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useTranslations } from "next-intl"
import {
  MdAddCircleOutline,
  MdOutlineDashboard,
  MdOutlineEdit,
  MdOutlineStorefront,
} from "react-icons/md"
import LanguageSwitcher from "@/app/components/i18n/language-switcher"

const sideBarLinks = [
  { key: "overview", path: "/dashboard", icon: MdOutlineDashboard },
  { key: "addProduct", path: "/dashboard/add-product", icon: MdAddCircleOutline },
  { key: "editProduct", path: "/dashboard/update-product", icon: MdOutlineEdit },
] as const

/**
 * Phones: a top bar with the links as three equal tabs (icon above label).
 * md and up: a sticky sidebar on the start side (right in RTL).
 */
export default function SideBar() {
  const t = useTranslations("Dashboard.sidebar")
  const pathname = usePathname()

  return (
    <aside className="z-10 border-b border-[#EDE6DA] bg-white md:sticky md:top-0 md:flex md:h-dvh md:w-64 md:shrink-0 md:flex-col md:border-e md:border-b-0">
      <div className="flex items-center justify-between gap-3 px-4 py-3 md:px-6 md:py-6">
        <Link href="/dashboard" className="flex flex-col leading-tight">
          <span className="text-xl font-bold text-[#1F1F1F]" dir="ltr">
            Furniro
          </span>
          <span className="text-xs font-medium tracking-wide text-[#B88E2F]">
            {t("title")}
          </span>
        </Link>
        {/* On phones the language button sits next to the brand */}
        <div className="md:hidden">
          <LanguageSwitcher compact />
        </div>
      </div>

      <nav
        aria-label={t("ariaLabel")}
        className="grid grid-cols-3 gap-1 px-3 pb-3 md:flex md:flex-1 md:flex-col md:px-4 md:pb-0"
      >
        {sideBarLinks.map(({ key, path, icon: Icon }) => {
          const isActive = pathname === path

          return (
            <Link
              key={key}
              href={path}
              aria-current={isActive ? "page" : undefined}
              className={`flex flex-col items-center justify-center gap-1 rounded-xl px-2 py-2 text-center text-xs font-medium transition-colors md:flex-row md:justify-start md:gap-3 md:px-3 md:py-2.5 md:text-start md:text-[15px] ${
                isActive
                  ? "bg-[#B88E2F] text-white shadow-sm"
                  : "text-[#3A3A3A] hover:bg-[#F9F1E7]"
              }`}
            >
              <Icon size={20} aria-hidden />
              <span className="leading-tight md:whitespace-nowrap">{t(key)}</span>
            </Link>
          )
        })}
      </nav>

      <div className="hidden border-t border-[#EDE6DA] p-4 md:flex md:flex-col md:gap-2">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-medium text-[#616161] transition-colors hover:bg-[#F9F1E7] hover:text-[#3A3A3A]"
        >
          <MdOutlineStorefront size={20} aria-hidden />
          {t("backToStore")}
        </Link>
        <div className="px-1">
          <LanguageSwitcher compact />
        </div>
      </div>
    </aside>
  )
}
