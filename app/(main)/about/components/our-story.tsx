import Image from "next/image"
import { getTranslations } from "next-intl/server"
import bedroomImg from "../../../../public/bedroom.svg"
import livingImg from "../../../../public/living.svg"

export default async function OurStory() {
  const t = await getTranslations("AboutPage.story")

  return (
    <section className="container my-20 flex flex-col-reverse md:flex-row items-center gap-12">
      <div className="flex-1">
        <span className="text-[#B88E2F] font-semibold tracking-widest uppercase text-[14px]">
          {t("label")}
        </span>
        <h2 className="text-[32px] sm:text-[40px] font-bold leading-tight my-4">
          {t("title")}
        </h2>
        <p className="text-[16px] text-[#616161] leading-7 mb-4">
          {t("paragraph1")}
        </p>
        <p className="text-[16px] text-[#616161] leading-7">
          {t("paragraph2")}
        </p>
      </div>

      <div className="flex-1 flex gap-4 justify-center">
        <Image
          src={livingImg}
          alt={t("livingAlt")}
          className="w-1/2 max-w-[260px] h-auto rounded-2xl object-cover mt-10"
        />
        <Image
          src={bedroomImg}
          alt={t("bedroomAlt")}
          className="w-1/2 max-w-[260px] h-auto rounded-2xl object-cover"
        />
      </div>
    </section>
  )
}
