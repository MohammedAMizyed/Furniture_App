import { categoriesServices } from "@/services/categories"
import Image from "next/image"
import furnitureImg from "../../../../public/bedroom.svg"
import kitchenImg from "../../../../public/dining.svg"
import decorationImg from "../../../../public/living.svg"
import { getTranslations } from "next-intl/server"
import CategoriesSwiper from "./categories-swiper"

export default async function Categories() {
  const t = await getTranslations("HomePage.categories")
  const categoriesImages: Record<string, typeof furnitureImg> = {
    furniture: furnitureImg,
    "home-decoration": decorationImg,
    "kitchen-accessories": kitchenImg,
  }
  const categoriesData = (await categoriesServices.get())?.map((item) => ({
    ...item,
    // Category names come from the API in English, so translate them by slug
    name: t.has(`items.${item.slug}`) ? t(`items.${item.slug}`) : item.name,
  }))

  return (
    <div className="container ">
      <div className="my-20 flex justify-center items-center flex-col ">
        <h1 className="text-[32px] font-bold">{t("title")}</h1>
        <h2 className="text-[20px] text-center  font-normal text-[#666666]">
          {t("subtitle")}
        </h2>
      </div>
      <div className="hidden lg:flex flex-wrap justify-center items-center gap-5">
        {categoriesData?.map((item, index) => {
          return (
            <div
              className="flex flex-col justify-center items-center"
              key={index}
            >
              <div className="max-h-[480px] max-w-[380px] overflow-hidden rounded-xl">
                <Image
                  className="h-full w-full object-cover"
                  src={categoriesImages[item.slug]}
                  alt={item.name}
                />
              </div>
              <h2 className="my-5 text-[24px] font-semibold">{item.name}</h2>
            </div>
          )
        })}
      </div>
      <div className="block lg:hidden">
        <CategoriesSwiper categoriesData={categoriesData} />
      </div>
    </div>
  )
}
