"use client"

import { Product } from "@/types/product"
import { formatPrice } from "@/utils/format-price"
import { ActionIcon, Button } from "@mantine/core"
import Image from "next/image"
import Link from "next/link"
import { MdFavorite, MdOutlineShoppingCart } from "react-icons/md"

type Props = {
  product: Product
  inCart: boolean
  onAddToCart: () => void
  onRemove: () => void
}

export default function FavoriteCard({
  product,
  inCart,
  onAddToCart,
  onRemove,
}: Props) {
  return (
    <li className="flex flex-col overflow-hidden rounded-xl bg-[#F4F5F7]">
      <div className="relative bg-[#F9F1E7]">
        <Link href={`/shop/${product.id}`}>
          <Image
            className="h-[220px] w-full object-contain"
            src={product.thumbnail || product.images[0]}
            alt={product.title}
            width={300}
            height={220}
          />
        </Link>
        <ActionIcon
          className="absolute! top-3 inset-e-3"
          variant="white"
          color="red"
          radius="xl"
          size="lg"
          aria-label={`Remove ${product.title} from favorites`}
          onClick={onRemove}
        >
          <MdFavorite size={20} />
        </ActionIcon>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <Link
          href={`/shop/${product.id}`}
          className="line-clamp-1 text-[18px] font-semibold hover:text-[#B88E2F]"
        >
          {product.title}
        </Link>
        <p className="line-clamp-2 text-sm text-[#898989]">
          {product.description}
        </p>
        <p className="mt-auto text-[20px] font-semibold">
          {formatPrice(product.price)}
        </p>

        {inCart ? (
          <Button
            component={Link}
            href="/cart"
            variant="outline"
            color="dark"
            radius="xs"
          >
            In your cart
          </Button>
        ) : (
          <Button
            onClick={onAddToCart}
            leftSection={<MdOutlineShoppingCart size={18} />}
            radius="xs"
            className="bg-[#B88E2F]! hover:bg-[#b88f2fcf]!"
          >
            Add To Cart
          </Button>
        )}
      </div>
    </li>
  )
}
