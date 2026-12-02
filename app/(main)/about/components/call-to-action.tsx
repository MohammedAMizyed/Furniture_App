import Link from "next/link"
import { getTranslations } from "next-intl/server"

export default async function CallToAction() {
  const t = await getTranslations("AboutPage.cta")

  return (
    <section className="container my-20">
      <div className="rounded-2xl bg-[#B88E2F] text-white text-center px-6 py-14">
        <h2 className="text-[28px] sm:text-[36px] font-bold mb-3">
          {t("title")}
        </h2>
        <p className="text-[16px] opacity-90 max-w-[500px] mx-auto mb-8">
          {t("description")}
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/shop"
            className="bg-white text-[#B88E2F] font-semibold px-8 py-3 rounded-lg hover:bg-[#F9F1E7] duration-200"
          >
            {t("shopNow")}
          </Link>
          <Link
            href="/contact"
            className="border-2 border-white font-semibold px-8 py-3 rounded-lg hover:bg-white hover:text-[#B88E2F] duration-200"
          >
            {t("contactUs")}
          </Link>
        </div>
      </div>
    </section>
  )
}
