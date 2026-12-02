import { Button } from "@mantine/core"
import Link from "next/link"
import { MdOutlineShoppingCart } from "react-icons/md"

export default function EmptyCart() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-20 text-center">
      <MdOutlineShoppingCart size={64} className="text-[#B88E2F]" />
      <h2 className="text-3xl font-bold">Your cart is empty</h2>
      <p className="text-[#9F9F9F]">
        Looks like you haven&apos;t added anything yet.
      </p>
      <Button
        component={Link}
        href="/shop"
        radius="xs"
        size="md"
        className="bg-[#B88E2F]!"
      >
        Continue Shopping
      </Button>
    </div>
  )
}
