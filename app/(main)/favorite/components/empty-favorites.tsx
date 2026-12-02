import { Button } from "@mantine/core"
import Link from "next/link"
import { MdFavoriteBorder } from "react-icons/md"

export default function EmptyFavorites() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-20 text-center">
      <MdFavoriteBorder size={64} className="text-[#B88E2F]" />
      <h2 className="text-3xl font-bold">No favorites yet</h2>
      <p className="text-[#9F9F9F]">
        Tap &quot;Like&quot; on any product to save it here.
      </p>
      <Button
        component={Link}
        href="/shop"
        radius="xs"
        size="md"
        className="bg-[#B88E2F]!"
      >
        Browse Products
      </Button>
    </div>
  )
}
