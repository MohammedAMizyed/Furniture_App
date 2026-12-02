"use client"

import usePersistHydrated from "@/hooks/usePersistHydrated"
import useCartStore, { getCartTotals } from "@/stores/useCart"
import { Button } from "@mantine/core"
import { notifications } from "@mantine/notifications"
import CartItem from "./cart-item"
import CartSkeleton from "./cart-skeleton"
import CartTotals from "./cart-totals"
import EmptyCart from "./empty-cart"

export default function CartView() {
  const hydrated = usePersistHydrated(useCartStore)
  const products = useCartStore((state) => state.products)
  const remove = useCartStore((state) => state.remove)
  const setQuantity = useCartStore((state) => state.setQuantity)
  const reset = useCartStore((state) => state.reset)

  if (!hydrated) return <CartSkeleton />
  if (products.length === 0) return <EmptyCart />

  const { count, subtotal } = getCartTotals(products)

  const handleRemove = (id: number, title: string) => {
    remove(id)
    notifications.show({
      title: "Removed from cart",
      message: title,
      position: "top-center",
    })
  }

  const handleClear = () => {
    reset()
    notifications.show({
      title: "Cart cleared",
      message: "Your cart is empty now",
      position: "top-center",
    })
  }

  return (
    <div className="my-15 grid gap-10 lg:grid-cols-[1fr_360px]">
      <section aria-label="Cart items" className="min-w-0">
        <div className="hidden grid-cols-[2fr_1fr_1fr_1fr_auto] gap-4 rounded-t-md bg-[#F9F1E7] px-2 py-3 font-medium sm:grid">
          <span>Product</span>
          <span>Price</span>
          <span>Quantity</span>
          <span>Subtotal</span>
          <span className="w-7" />
        </div>

        <ul className="sm:px-2">
          {products.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onQuantityChange={(quantity) => setQuantity(item.id, quantity)}
              onRemove={() => handleRemove(item.id, item.title)}
            />
          ))}
        </ul>

        <Button
          onClick={handleClear}
          variant="subtle"
          color="red"
          className="mt-4"
        >
          Clear Cart
        </Button>
      </section>

      <CartTotals count={count} subtotal={subtotal} />
    </div>
  )
}
