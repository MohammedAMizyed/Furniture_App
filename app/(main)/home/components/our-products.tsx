import ProductCard from "@/app/components/layout/product-card"
import { productsServices } from "@/services/products"
import Link from "next/link"
import { getTranslations } from "next-intl/server"

export default async function OurProducts() {
  const t = await getTranslations("HomePage.ourProducts")
  const products = await productsServices.getByCategory({
    category: "kitchen-accessories",
    limit: 8,
  })

  return (
    <section className="container my-20">
      <h2 className="mb-10 text-center text-[40px] font-bold">{t("title")}</h2>

      <ul className="grid grid-cols-1 gap-6 min-[480px]:grid-cols-2 lg:grid-cols-4">
        {products.map((item) => (
          <li key={item.id}>
            <ProductCard product={item} />
          </li>
        ))}
      </ul>

      {/* Styled Link instead of <Link><Button>: a button inside a link is invalid HTML */}
      <Link
        href="/shop"
        className="mx-auto mt-12 flex h-14 w-[245px] items-center justify-center border border-[#B88E2F] text-lg font-semibold text-[#B88E2F] transition-colors duration-300 hover:bg-[#B88E2F] hover:text-white"
      >
        {t("seeMore")}
      </Link>
    </section>
  )
}
