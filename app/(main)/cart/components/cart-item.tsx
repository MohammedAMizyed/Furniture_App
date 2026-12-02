"use client"

import { CartItem as CartItemType } from "@/stores/useCart"
import { ActionIcon } from "@mantine/core"
import { useTranslations } from "next-intl"
import Image from "next/image"
import Link from "next/link"
import { MdDelete } from "react-icons/md"
import { formatPrice } from "@/utils/format-price"
import QuantityControl from "./quantity-control"

type Props = {
  item: CartItemType
  onQuantityChange: (quantity: number) => void
  onRemove: () => void
}

// One cart row: stacked card on mobile, grid row matching the header from sm up
export default function CartItem({ item, onQuantityChange, onRemove }: Props) {
  const t = useTranslations("CartPage.item")

  return (
    <li className="grid grid-cols-[1fr_auto] items-center gap-4 border-b border-[#F9F1E7] py-4 sm:grid-cols-[2fr_1fr_1fr_1fr_auto]">
      <div className="flex min-w-0 items-center gap-4">
        <Image
          className="h-[90px] w-[100px] shrink-0 rounded-lg bg-[#F9F1E7] object-contain"
          src={item.thumbnail || item.images[0]}
          alt={item.title}
          width={100}
          height={90}
        />
        <div className="min-w-0">
          {/* Product data comes from the API in English */}
          <Link
            href={`/shop/${item.id}`}
            dir="auto"
            className="line-clamp-2 font-medium hover:text-[#B88E2F] rtl:text-right"
          >
            {item.title}
          </Link>
          <p className="text-sm text-[#9F9F9F] sm:hidden">
            <span className="sr-only">{t("price")}: </span>
            {formatPrice(item.price)}
          </p>
        </div>
      </div>

      <ActionIcon
        className="sm:order-last"
        variant="subtle"
        color="#B88E2F"
        aria-label={t("remove", { title: item.title })}
        onClick={onRemove}
      >
        <MdDelete size={22} />
      </ActionIcon>

      <span className="hidden text-[#9F9F9F] sm:block">
        {formatPrice(item.price)}
      </span>

      <QuantityControl
        quantity={item.quantity}
        max={item.stock}
        onChange={onQuantityChange}
      />

      <span className="text-end font-medium sm:text-start">
        <span className="sr-only">{t("subtotal")}: </span>
        {formatPrice(item.price * item.quantity)}
      </span>
    </li>
  )
}
