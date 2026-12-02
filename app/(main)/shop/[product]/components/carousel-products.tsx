"use client"

import ProductCard from "@/app/components/layout/product-card"
import { productsServices } from "@/services/products"
import { Skeleton } from "@mantine/core"
import { useQuery } from "@tanstack/react-query"
import { useTranslations } from "next-intl"
import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation } from "swiper/modules"
import "swiper/css"
import "swiper/css/navigation"

type Props = {
  category: string
  // The product being viewed, so it isn't suggested to itself
  excludeId: number
}

export default function CarouselProducts({ category, excludeId }: Props) {
  const t = useTranslations("ProductPage.related")
  const {
    data: products,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["related-products", category],
    queryFn: () => productsServices.getByCategory({ category, limit: 9 }),
  })

  const related = products?.filter((item) => item.id !== excludeId) ?? []

  // Nothing else in this category: hide the section instead of an empty slider
  if (!isLoading && !isError && related.length === 0) return null

  return (
    <section className="container mb-16">
      <div className="mb-8 text-center">
        <h2 className="text-[30px] font-bold sm:text-[36px]">{t("title")}</h2>
        <p className="mt-2 text-[#9F9F9F]">{t("subtitle")}</p>
      </div>

      {isError ? (
        <p className="text-center text-red-600">{t("error")}</p>
      ) : isLoading ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }, (_, i) => (
            <Skeleton
              key={i}
              className={`h-[380px]! rounded-2xl! ${i > 0 ? "hidden sm:block" : ""} ${i > 1 ? "sm:hidden lg:block" : ""}`}
            />
          ))}
        </div>
      ) : (
        <Swiper
          modules={[Navigation]}
          navigation
          spaceBetween={20}
          slidesPerView={1.15}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1280: { slidesPerView: 4 },
          }}
          className="related-swiper pb-2!"
        >
          {related.map((item) => (
            <SwiperSlide key={item.id} className="h-auto!">
              <ProductCard product={item} />
            </SwiperSlide>
          ))}
        </Swiper>
      )}
    </section>
  )
}
