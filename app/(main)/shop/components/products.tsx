"use client"
import { Button } from "@mantine/core"
import { useTranslations } from "next-intl"
import ProductCard from "@/app/components/layout/product-card"
import { Product } from "@/types/product"
import ProductsGridSkeleton from "./products-grid-skeleton"

type Props = {
  products: Product[] | undefined
  isPending: boolean
  isError: boolean
  // True while a new page/search loads and the old results are still shown.
  isUpdating: boolean
  onRetry: () => void
  onClearSearch: () => void
}
export default function Products({
  products,
  isPending,
  isError,
  isUpdating,
  onRetry,
  onClearSearch,
}: Props) {
  const t = useTranslations("ShopPage.products")

  if (isPending) return <ProductsGridSkeleton />

  if (isError) {
    return (
      <div className="text-center my-16">
        <h2 className="text-red-700 text-2xl font-bold mb-4">
          {t("errorTitle")}
        </h2>
        <Button color="#B88E2F" onClick={onRetry}>
          {t("retry")}
        </Button>
      </div>
    )
  }

  if (!products?.length) {
    return (
      <div className="text-center my-16">
        <h2 className="text-2xl sm:text-3xl font-bold mb-2">
          {t("emptyTitle")}
        </h2>
        <p className="text-[#9F9F9F] mb-6">
          {t("emptyDescription")}
        </p>
        <Button color="#B88E2F" variant="outline" onClick={onClearSearch}>
          {t("clearSearch")}
        </Button>
      </div>
    )
  }

  return (
    <div
      aria-busy={isUpdating}
      className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 duration-200 ${
        isUpdating ? "opacity-50" : ""
      }`}
    >
      {products.map((item) => (
        <ProductCard key={item.id} product={item} />
      ))}
    </div>
  )
}
