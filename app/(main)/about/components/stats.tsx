import { getTranslations } from "next-intl/server"
import { stats } from "../data"

export default async function Stats() {
  const t = await getTranslations("AboutPage.stats")

  return (
    <section className="bg-[#F9F1E7] py-14">
      <div className="container grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {stats.map((item) => (
          <div key={item.key}>
            <div className="text-[36px] sm:text-[48px] font-bold text-[#B88E2F]">
              {item.value}
            </div>
            <div className="text-[15px] sm:text-[18px] font-medium text-[#616161]">
              {t(item.key)}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
