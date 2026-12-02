"use client"

import usePersistHydrated from "@/hooks/usePersistHydrated"
import useCartStore from "@/stores/useCart"
import useFavorite from "@/stores/useFavorite"
import { Product } from "@/types/product"
import { formatPrice } from "@/utils/format-price"
import { ActionIcon, Button } from "@mantine/core"
import { notifications } from "@mantine/notifications"
import { useTranslations } from "next-intl"
import Image from "next/image"
import Link from "next/link"
import { FaStar } from "react-icons/fa"
import {
  MdCheck,
  MdFavorite,
  MdFavoriteBorder,
  MdOutlineShoppingCart,
} from "react-icons/md"

type Props = { product: Product }

const LOW_STOCK = 5

export default function ProductCard({ product }: Props) {
  const t = useTranslations("ProductCard")

  // Select only what we need so the card doesn't re-render on unrelated changes
  const addToCart = useCartStore((state) => state.add)
  const isInCart = useCartStore((state) =>
    state.products.some((item) => item.id === product.id),
  )
  const addFavorite = useFavorite((state) => state.add)
  const removeFavorite = useFavorite((state) => state.delete)
  const isFavoriteStored = useFavorite((state) =>
    state.products.some((item) => item.id === product.id),
  )

  // Persisted stores are empty on the server: only show their state after hydration
  const cartHydrated = usePersistHydrated(useCartStore)
  const favoritesHydrated = usePersistHydrated(useFavorite)
  const inCart = cartHydrated && isInCart
  const isFavorite = favoritesHydrated && isFavoriteStored

  const href = `/shop/${product.id}`
  const discount = Math.round(product.discountPercentage)
  const originalPrice =
    discount >= 1 ? product.price / (1 - product.discountPercentage / 100) : null
  const outOfStock = product.stock <= 0
  const lowStock = !outOfStock && product.stock <= LOW_STOCK

  function handleAddToCart() {
    addToCart(product)
    notifications.show({
      title: t("addedToCart"),
      message: product.title,
      position: "top-center",
    })
  }

  function handleToggleFavorite() {
    if (isFavorite) {
      removeFavorite(product.id)
      notifications.show({
        title: t("removedFromFavorites"),
        message: product.title,
        position: "top-center",
      })
      return
    }
    addFavorite(product)
    notifications.show({
      title: t("addedToFavorites"),
      message: product.title,
      position: "top-center",
    })
  }

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#F0E6D8] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-square overflow-hidden bg-[#F4F5F7]">
        {/* Image link is hidden from keyboard/screen readers: the title link below is the real one */}
        <Link href={href} tabIndex={-1} aria-hidden className="absolute inset-0">
          <Image
            src={product.thumbnail || product.images[0]}
            alt=""
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-contain p-6 transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        <div className="pointer-events-none absolute top-3 flex flex-col items-start gap-2 ltr:left-3 rtl:right-3">
          {discount >= 1 && (
            <span className="rounded-full bg-[#E97171] px-2.5 py-1 text-xs font-bold text-white">
              {/* ltr keeps "-7%" from turning into "7%-" in Arabic */}
              <span aria-hidden dir="ltr">
                -{discount}%
              </span>
              <span className="sr-only">{t("discount", { discount })}</span>
            </span>
          )}
          {lowStock && (
            <span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-[#B88E2F] shadow-sm">
              {t("lowStock", { count: product.stock })}
            </span>
          )}
        </div>

        <ActionIcon
          onClick={handleToggleFavorite}
          variant="white"
          color={isFavorite ? "red" : "dark"}
          radius="xl"
          size="lg"
          aria-pressed={isFavorite}
          aria-label={t(isFavorite ? "removeFromFavorites" : "addToFavorites", {
            title: product.title,
          })}
          className="absolute! top-3 shadow-sm transition-transform hover:scale-110 ltr:right-3 rtl:left-3"
        >
          {isFavorite ? <MdFavorite size={20} /> : <MdFavoriteBorder size={20} />}
        </ActionIcon>

        {/*
          On devices with a mouse the cart button slides up on hover/focus.
          On touch screens (no hover) it is always visible.
        */}
        <div className="absolute inset-x-3 bottom-3 transition-all duration-300 [@media(hover:hover)]:translate-y-3 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-focus-within:translate-y-0 [@media(hover:hover)]:group-focus-within:opacity-100 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100">
          {inCart ? (
            <Button
              component={Link}
              href="/cart"
              fullWidth
              radius="md"
              variant="white"
              color="dark"
              leftSection={<MdCheck size={18} />}
              className="shadow-md"
            >
              {t("viewInCart")}
            </Button>
          ) : (
            <Button
              onClick={handleAddToCart}
              disabled={outOfStock}
              fullWidth
              radius="md"
              leftSection={<MdOutlineShoppingCart size={18} />}
              className="bg-[#B88E2F]! shadow-md hover:bg-[#a37c25]! disabled:bg-[#d8d2c8]!"
            >
              {outOfStock ? t("outOfStock") : t("addToCart")}
            </Button>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div
          className="flex items-center gap-1 text-sm text-[#616161]"
          role="img"
          aria-label={t("rating", { rating: product.rating.toFixed(1) })}
        >
          <FaStar aria-hidden className="text-[#FFC700]" />
          <span aria-hidden>{product.rating.toFixed(1)}</span>
        </div>

        {/*
          Product data comes from the API in English. dir="auto" keeps the
          text LTR (so "..." lands at the end), rtl:text-right keeps it aligned
          with the rest of the card on the Arabic page.
        */}
        <h3
          dir="auto"
          className="line-clamp-1 text-[17px] font-semibold rtl:text-right"
        >
          <Link href={href} className="hover:text-[#B88E2F]">
            {product.title}
          </Link>
        </h3>

        <p dir="auto" className="line-clamp-2 text-sm text-[#898989] rtl:text-right">
          {product.description}
        </p>

        <div className="mt-auto flex flex-wrap items-baseline gap-2 pt-2">
          <span className="text-xl font-semibold">
            {formatPrice(product.price)}
          </span>
          {originalPrice && (
            <span className="text-sm text-[#B0B0B0] line-through">
              <span className="sr-only">{t("originalPrice")}: </span>
              {formatPrice(originalPrice)}
            </span>
          )}
        </div>
      </div>
    </article>
  )
}
