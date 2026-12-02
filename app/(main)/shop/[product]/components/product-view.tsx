"use client"
import { Button } from "@mantine/core"
import { useTranslations } from "next-intl"
import Link from "next/link"
import { useParams } from "next/navigation"
import { useProduct } from "@/hooks/useProduct"
import HeroSection from "./hero-section"
import ProductDetails from "./product-details"
import ProductSkeleton from "./product-skeleton"

export default function ProductView() {
  const t = useTranslations("ProductPage")
  const { product } = useParams<{ product: string }>()
  const { data, isLoading, isError } = useProduct(product)

  if (isLoading) return <ProductSkeleton />

  if (isError || !data)
    return (
      <>
        <HeroSection />
        <div className="container flex flex-col items-center gap-4 py-24 text-center">
          <h1 className="text-[28px] font-bold">{t("notFound.title")}</h1>
          <p className="text-[#898989]">{t("notFound.description")}</p>
          <Button
            component={Link}
            href="/shop"
            radius="md"
            className="bg-[#B88E2F]! hover:bg-[#a37c25]!"
          >
            {t("notFound.back")}
          </Button>
        </div>
      </>
    )

  return <ProductDetails product={data} />
}
