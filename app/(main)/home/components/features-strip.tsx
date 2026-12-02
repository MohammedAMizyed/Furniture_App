import { getTranslations } from "next-intl/server"
import { MdHeadsetMic, MdLocalShipping, MdLock, MdVerified } from "react-icons/md"
import { features } from "../data"

const icons = {
  shipping: MdLocalShipping,
  warranty: MdVerified,
  payment: MdLock,
  support: MdHeadsetMic,
}

export default async function FeaturesStrip() {
  const t = await getTranslations("HomePage.features")

  return (
    <section className="border-b border-[#F0E6D8] bg-[#FCF8F3]">
      <ul className="container grid grid-cols-2 gap-x-4 gap-y-8 py-10 lg:grid-cols-4">
        {features.map((item) => {
          const Icon = icons[item.key]
          return (
            <li key={item.key} className="flex items-center gap-3 sm:gap-4">
              <span className="flex h-10 w-10 shrink-0 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-white text-[#B88E2F] shadow-sm">
                <Icon size={22} aria-hidden />
              </span>
              <div className="min-w-0">
                <h3 className="font-semibold sm:text-lg">
                  {t(`${item.key}.title`)}
                </h3>
                <p className="text-sm text-[#898989]">
                  {t(`${item.key}.description`)}
                </p>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
