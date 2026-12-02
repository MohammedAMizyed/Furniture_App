import type { Metadata } from "next"
import { Suspense } from "react"
import Advantages from "@/app/components/layout/advantages"
import LandingPages from "@/app/components/layout/landing"
import ShopProducts from "./components/shop-products"
import ProductsGridSkeleton from "./components/products-grid-skeleton"

export const metadata: Metadata = {
  title: "Shop",
  description: "Browse, search and sort all Furniro products.",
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
