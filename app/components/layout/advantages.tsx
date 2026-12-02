import hight from "../../../public/trophy 1.svg"
import freeShop from "../../../public/free shipping.svg"
import support from "../../../public/support.svg"
import chick from "../../../public/chick.svg"
import Image from "next/image"
import { getLocale, getTranslations } from "next-intl/server"
import { getDirection, type Locale } from "@/i18n/config"

const advantages = [
  { id: 0, img: hight, key: "quality" },
  { id: 1, img: chick, key: "warranty" },
  { id: 2, img: freeShop, key: "shipping" },
  { id: 3, img: support, key: "support" },
] as const

export default async function Advantages() {
  const locale = (await getLocale()) as Locale
  const t = await getTranslations("Advantages")

  return (
    // lang/dir here so the strip follows the language on every page
    <div
      lang={locale}
      dir={getDirection(locale)}
      className=" bg-[#FAF3EA] mt-5 py-15"
    >
      <div className="container flex-wrap  flex justify-center items-center gap-10">
        {advantages.map((item) => {
          return (
            <div className="flex-[100%] sm:flex-[20%] " key={item.id}>
              <div className="flex  sm:justify-center items-center gap-4">
                <div>
                  <Image
                    className="object-cover  sm:min-w-[60px]"
                    alt=""
                    src={item.img}
                  />
                </div>
                <div>
                  <h1 className="sm:text-[25px] text-[18px] font-semibold">
                    {t(`${item.key}.title`)}
                  </h1>
                  <p className="sm:text-[20px] text-[15px] font-medium">
                    {t(`${item.key}.desc`)}
                  </p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
