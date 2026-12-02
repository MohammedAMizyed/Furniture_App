import type { Metadata } from "next"
import Link from "next/link"
import { getTranslations } from "next-intl/server"
import {
  MdAddCircleOutline,
  MdArrowForward,
  MdOutlineEdit,
  MdOutlineStorefront,
} from "react-icons/md"
import PageHeader from "./components/page-header"

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Dashboard.home.metadata")

  return {
    title: t("title"),
    description: t("description"),
  }
}

const actions = [
  { key: "add", href: "/dashboard/add-product", icon: MdAddCircleOutline },
  { key: "edit", href: "/dashboard/update-product", icon: MdOutlineEdit },
  { key: "store", href: "/", icon: MdOutlineStorefront },
] as const

export default async function DashboardHome() {
  const t = await getTranslations("Dashboard.home")

  return (
    <>
      <PageHeader title={t("title")} subtitle={t("description")} />

      <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-[#9F9F9F]">
        {t("quickActions")}
      </h2>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {actions.map(({ key, href, icon: Icon }) => (
          <li key={key}>
            <Link
              href={href}
              className="group flex h-full flex-col rounded-2xl border border-[#EDE6DA] bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#B88E2F]/40 hover:shadow-lg"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F9F1E7] text-[#B88E2F]">
                <Icon size={24} aria-hidden />
              </span>
              <span className="mt-4 text-lg font-semibold text-[#1F1F1F]">
                {t(`actions.${key}.title`)}
              </span>
              <span className="mt-1 flex-1 text-sm text-[#616161] ltr:leading-relaxed rtl:leading-loose">
                {t(`actions.${key}.description`)}
              </span>
              <span className="mt-4 flex items-center gap-1 text-sm font-semibold text-[#B88E2F]">
                {t("open")}
                <MdArrowForward
                  size={16}
                  aria-hidden
                  className="transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}
