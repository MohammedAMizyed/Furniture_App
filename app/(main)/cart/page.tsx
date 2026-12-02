import Advantages from "@/app/components/layout/advantages"
import LandingPages from "@/app/components/layout/landing"
import type { Metadata } from "next"
import { getTranslations } from "next-intl/server"
import CartView from "./components/cart-view"

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("CartPage.metadata")

  return {
    title: t("title"),
    description: t("description"),
  }
}

export default function CartPage() {
  return (
    <div>
      <LandingPages />
      <div className="container">
        <CartView />
      </div>
      <Advantages />
    </div>
  )
}
