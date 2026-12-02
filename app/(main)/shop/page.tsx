import type { Metadata } from "next"
import { Suspense } from "react"
import { getTranslations } from "next-intl/server"
import Advantages from "@/app/components/layout/advantages"
import LandingPages from "@/app/components/layout/landing"
import ShopProducts from "./components/shop-products"
import ProductsGridSkeleton from "./components/products-grid-skeleton"

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("ShopPage.metadata")

  return {
    title: t("title"),
    description: t("description"),
  }
}

export default function ShopPage() {
  return (
    <>
      <LandingPages />
      {/* ShopProducts reads the URL with useSearchParams, which needs a
          Suspense boundary or the production build fails. */}
      <Suspense
        fallback={
          <div className="container my-10">
            <ProductsGridSkeleton />
          </div>
        }
      >
        <ShopProducts />
      </Suspense>
      <Advantages />
    </>
  )
}
