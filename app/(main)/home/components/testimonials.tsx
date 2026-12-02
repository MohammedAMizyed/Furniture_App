import { getTranslations } from "next-intl/server"
import { FaQuoteLeft, FaStar } from "react-icons/fa"
import { testimonials } from "../data"
import SectionHeading from "./section-heading"

export default async function Testimonials() {
  const t = await getTranslations("HomePage.testimonials")

  return (
    <section className="container my-20">
      <SectionHeading label={t("label")} title={t("title")} />

      <ul className="grid gap-6 md:grid-cols-3">
        {testimonials.map((item) => {
          const name = t(`items.${item.key}.name`)
          return (
            <li
              key={item.key}
              className="flex flex-col rounded-2xl border border-[#F0E6D8] bg-white p-7 transition-shadow duration-300 hover:shadow-xl"
            >
              <div className="flex items-center justify-between">
                <div
                  className="flex gap-1 text-[#B88E2F]"
                  role="img"
                  aria-label={t("ratingLabel", { rating: item.rating })}
                >
                  {Array.from({ length: 5 }, (_, i) => (
                    <FaStar
                      key={i}
                      aria-hidden
                      className={i < item.rating ? "" : "text-[#E5DCCF]"}
                    />
                  ))}
                </div>
                <FaQuoteLeft
                  aria-hidden
                  size={28}
                  className="text-[#F0E6D8] rtl:-scale-x-100"
                />
              </div>

              <blockquote className="mt-5 flex-1 text-[#4a4a4a] ltr:leading-relaxed rtl:leading-loose">
                {t(`items.${item.key}.quote`)}
              </blockquote>

              <div className="mt-6 flex items-center gap-3 border-t border-[#F0E6D8] pt-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F9F1E7] font-bold text-[#B88E2F]">
                  {name.charAt(0)}
                </span>
                <div>
                  <p className="font-semibold">{name}</p>
                  <p className="text-sm text-[#9F9F9F]">
                    {t(`items.${item.key}.city`)}
                  </p>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
