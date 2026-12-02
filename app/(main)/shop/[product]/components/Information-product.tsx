"use client"
import { Product } from "@/types/product"
import { Avatar, Rating, Tabs } from "@mantine/core"
import { useLocale, useTranslations } from "next-intl"

type Props = {
  product: Product
}

// "Emily Johnson" -> "EJ"
function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()
}

export default function InformationProduct({ product }: Props) {
  const t = useTranslations("ProductPage")
  const locale = useLocale()
  const dateFormatter = new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeZone: "UTC",
  })

  const { width, height, depth } = product.dimensions
  const info = [
    { key: "brand", value: product.brand },
    { key: "weight", value: String(product.weight) },
    {
      key: "dimensions",
      value: t("info.dimensionsValue", { width, height, depth }),
    },
    { key: "minimumOrder", value: String(product.minimumOrderQuantity) },
    { key: "warranty", value: product.warrantyInformation },
    { key: "shipping", value: product.shippingInformation },
    { key: "returns", value: product.returnPolicy },
  ].filter((row) => row.value)

  const tabClass =
    "text-[16px]! sm:text-[18px]! px-3! sm:px-6! data-[active=true]:text-black! text-[#9F9F9F]!"

  return (
    <section className="border-t border-[#D9D9D9]">
      <div className="container max-w-[1000px] py-10 lg:py-14">
        <Tabs defaultValue="description" color="#B88E2F">
          <Tabs.List justify="center" className="mb-8 flex-nowrap! overflow-x-auto">
            <Tabs.Tab value="description" className={tabClass}>
              {t("tabs.description")}
            </Tabs.Tab>
            <Tabs.Tab value="additional" className={tabClass}>
              {t("tabs.additional")}
            </Tabs.Tab>
            <Tabs.Tab value="reviews" className={tabClass}>
              {t("tabs.reviews", { count: product.reviews.length })}
            </Tabs.Tab>
          </Tabs.List>

          <Tabs.Panel value="description">
            <p
              dir="auto"
              className="text-[16px] leading-loose text-[#616161] rtl:text-right"
            >
              {product.description}
            </p>
            <p className="mt-4 text-[13px] text-[#9F9F9F] ltr:hidden">
              {t("apiNote")}
            </p>
          </Tabs.Panel>

          <Tabs.Panel value="additional">
            <dl className="overflow-hidden rounded-2xl border border-[#E8E8E8]">
              {info.map((row, index) => (
                <div
                  key={row.key}
                  className={`grid gap-1 px-5 py-4 sm:grid-cols-[220px_1fr] sm:gap-6 ${
                    index % 2 === 0 ? "bg-[#FAF3EA]" : "bg-white"
                  }`}
                >
                  <dt className="font-medium">{t(`info.${row.key}`)}</dt>
                  <dd dir="auto" className="text-[#616161] rtl:text-right">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Tabs.Panel>

          <Tabs.Panel value="reviews">
            {product.reviews.length === 0 ? (
              <p className="text-center text-[#9F9F9F]">{t("noReviews")}</p>
            ) : (
              <ul className="grid gap-4 md:grid-cols-2">
                {product.reviews.map((review, index) => (
                  <li
                    key={index}
                    className="flex flex-col gap-3 rounded-2xl border border-[#F0E6D8] bg-[#FCF8F3] p-5"
                  >
                    <div className="flex items-center gap-3">
                      <Avatar color="#B88E2F" radius="xl">
                        {initials(review.reviewerName)}
                      </Avatar>
                      <div className="min-w-0">
                        <div dir="auto" className="font-semibold rtl:text-right">
                          {review.reviewerName}
                        </div>
                        <div className="text-[13px] text-[#9F9F9F]">
                          {dateFormatter.format(new Date(review.date))}
                        </div>
                      </div>
                    </div>
                    <span
                      role="img"
                      aria-label={t("rating", { rating: review.rating })}
                    >
                      {/* Each review shows its own rating, not the product's */}
                      <Rating value={review.rating} readOnly size="sm" aria-hidden />
                    </span>
                    <p dir="auto" className="text-[#616161] rtl:text-right">
                      {review.comment}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </Tabs.Panel>
        </Tabs>
      </div>
    </section>
  )
}
