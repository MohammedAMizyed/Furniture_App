import { getTranslations } from "next-intl/server"
import { FaHammer, FaLeaf, FaHeart } from "react-icons/fa"
import { MdOutlineDesignServices } from "react-icons/md"
import { values } from "../data"

// Maps the key from data.ts to a real icon component.
const icons = {
  craft: FaHammer,
  leaf: FaLeaf,
  design: MdOutlineDesignServices,
  heart: FaHeart,
}

export default async function OurValues() {
  const t = await getTranslations("AboutPage.values")

  return (
    <section className="container my-20">
      <div className="text-center max-w-[600px] mx-auto mb-12">
        <h2 className="text-[32px] sm:text-[40px] font-bold">{t("title")}</h2>
        <p className="text-[16px] text-[#9F9F9F] mt-2">{t("subtitle")}</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {values.map((item) => {
          const Icon = icons[item.key]
          return (
            <div
              key={item.key}
              className="p-6 rounded-2xl border border-[#eee] hover:shadow-xl hover:-translate-y-1 duration-300 bg-white"
            >
              <div className="w-14 h-14 rounded-full bg-[#F9F1E7] flex items-center justify-center mb-4">
                <Icon size={24} color="#B88E2F" />
              </div>
              <h3 className="text-[20px] font-semibold mb-2">
                {t(`items.${item.key}.title`)}
              </h3>
              <p className="text-[15px] text-[#616161] leading-6">
                {t(`items.${item.key}.description`)}
              </p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
