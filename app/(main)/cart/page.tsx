import Advantages from "@/app/components/layout/advantages"
import LandingPages from "@/app/components/layout/landing"
import type { Metadata } from "next"
import CartView from "./components/cart-view"

export const metadata: Metadata = {
  title: "Cart",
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
