import { getTranslations } from "next-intl/server"
import { milestones } from "../data"

export default async function OurJourney() {
  const t = await getTranslations("AboutPage.journey")

  return (
    <section className="bg-[#FCF8F3] py-20">
      <div className="container">
        <h2 className="text-[32px] sm:text-[40px] font-bold text-center mb-12">
          {t("title")}
        </h2>

        {/* border-s / ms / -start are logical, so the timeline flips in RTL */}
        <ol className="relative border-s-2 border-[#B88E2F] max-w-[700px] mx-auto">
          {milestones.map((item) => (
            <li key={item.key} className="ms-8 mb-10 last:mb-0">
              <span className="absolute -start-[9px] mt-1.5 w-4 h-4 rounded-full bg-[#B88E2F] ring-4 ring-[#FCF8F3]" />
              <span className="text-[#B88E2F] font-bold text-[18px]">
                {item.year}
              </span>
              <h3 className="text-[22px] font-semibold">
                {t(`items.${item.key}.title`)}
              </h3>
              <p className="text-[15px] text-[#616161]">
                {t(`items.${item.key}.description`)}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
