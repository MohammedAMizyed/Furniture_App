import type { Metadata } from "next"
import { useTranslations } from "next-intl"
import { getTranslations } from "next-intl/server"
import Advantages from "@/app/components/layout/advantages"

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("MyPage.metadata")

  return {
    title: t("title"),
    description: t("description"),
  }
}

export default function MyPage() {
  const t = useTranslations("MyPage")

  return (
    <div>
      <section className="container my-16 text-center">
        <h1 className="text-[28px] font-semibold sm:text-[36px]">
          {t("title")}
        </h1>
        <p className="mt-2 text-[#9F9F9F]">{t("comingSoon")}</p>
      </section>
      <Advantages />
    </div>
  )
}
