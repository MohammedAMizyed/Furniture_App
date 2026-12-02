"use client"
import { ActionIcon, Button, Rating } from "@mantine/core"
import { notifications } from "@mantine/notifications"
import { useTranslations } from "next-intl"
import Link from "next/link"
import { useState } from "react"
import { FaFacebook, FaLinkedin, FaXTwitter } from "react-icons/fa6"
import {
  MdCheck,
  MdFavorite,
  MdFavoriteBorder,
  MdOutlineAssignmentReturn,
  MdOutlineLocalShipping,
  MdOutlineShoppingCart,
  MdOutlineVerifiedUser,
} from "react-icons/md"

import usePersistHydrated from "@/hooks/usePersistHydrated"
import useCartStore from "@/stores/useCart"
import useFavorite from "@/stores/useFavorite"
import { Product } from "@/types/product"
import { formatPrice } from "@/utils/format-price"
import CarouselProducts from "./carousel-products"
import HeroSection from "./hero-section"
import InformationProduct from "./Information-product"
import ProductGallery from "./product-gallery"
import QuantityPicker from "./quantity-picker"

const LOW_STOCK = 5

const shareNetworks = [
  {
    name: "Facebook",
    icon: FaFacebook,
    url: (u: string) => `https://www.facebook.com/sharer/sharer.php?u=${u}`,
  },
  {
    name: "LinkedIn",
    icon: FaLinkedin,
    url: (u: string) =>
      `https://www.linkedin.com/sharing/share-offsite/?url=${u}`,
  },
  {
    name: "X",
    icon: FaXTwitter,
    url: (u: string) => `https://twitter.com/intent/tweet?url=${u}`,
  },
]

type Props = { product: Product }

export default function ProductDetails({ product }: Props) {
  const t = useTranslations("ProductPage")
  const [quantity, setQuantity] = useState(1)

  const addToCart = useCartStore((state) => state.add)
  const setCartQuantity = useCartStore((state) => state.setQuantity)
  const isInCartStored = useCartStore((state) =>
    state.products.some((item) => item.id === product.id),
  )
  const addFavorite = useFavorite((state) => state.add)
  const removeFavorite = useFavorite((state) => state.delete)
  const isFavoriteStored = useFavorite((state) =>
    state.products.some((item) => item.id === product.id),
  )
  // Persisted stores are empty on the server: only trust them after hydration
  const cartHydrated = usePersistHydrated(useCartStore)
  const favoritesHydrated = usePersistHydrated(useFavorite)
  const inCart = cartHydrated && isInCartStored
  const isFavorite = favoritesHydrated && isFavoriteStored

  const discount = Math.round(product.discountPercentage)
  // API price is already discounted, same as the product cards
  const originalPrice =
    discount >= 1
      ? product.price / (1 - product.discountPercentage / 100)
      : null
  const outOfStock = product.stock <= 0
  const lowStock = !outOfStock && product.stock <= LOW_STOCK
  const rating = Math.round(product.rating * 2) / 2

  function handleAddToCart() {
    addToCart(product)
    setCartQuantity(product.id, quantity)
    notifications.show({
      title: t("addedToCart"),
      message: t("addedMessage", { count: quantity, title: product.title }),
      position: "top-center",
    })
  }

  function handleToggleFavorite() {
    if (isFavorite) removeFavorite(product.id)
    else addFavorite(product)
    notifications.show({
      title: t(isFavorite ? "removedFromFavorites" : "addedToFavorites"),
      message: product.title,
      position: "top-center",
    })
  }

  function handleShare(url: (u: string) => string) {
    const shareUrl = encodeURIComponent(window.location.href)
    window.open(url(shareUrl), "_blank", "noopener,noreferrer")
  }

  const perks = [
    {
      key: "shipping",
      icon: MdOutlineLocalShipping,
      value: product.shippingInformation,
    },
    {
      key: "warranty",
      icon: MdOutlineVerifiedUser,
      value: product.warrantyInformation,
    },
    {
      key: "returns",
      icon: MdOutlineAssignmentReturn,
      value: product.returnPolicy,
    },
  ] as const

  return (
    <>
      <HeroSection title={product.title} />

      <section className="container grid gap-10 py-10 lg:grid-cols-2 lg:gap-16 lg:py-14">
        <ProductGallery images={product.images} title={product.title} />

        <div className="flex min-w-0 flex-col gap-5">
          <div>
            {/* Product data comes from the API in English */}
            <h1
              dir="auto"
              className="text-[30px] font-semibold leading-tight sm:text-[40px] rtl:text-right"
            >
              {product.title}
            </h1>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <span className="text-[26px] font-semibold text-[#B88E2F]">
                {formatPrice(product.price)}
              </span>
              {originalPrice && (
                <>
                  <span className="text-[18px] text-[#B0B0B0] line-through">
                    <span className="sr-only">{t("originalPrice")}: </span>
                    {formatPrice(originalPrice)}
                  </span>
                  <span className="rounded-full bg-[#E97171] px-3 py-1 text-xs font-bold text-white">
                    {t("save", { discount })}
                  </span>
                </>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-sm text-[#9F9F9F]">
            <span
              role="img"
              aria-label={t("rating", { rating: product.rating.toFixed(1) })}
              className="flex items-center gap-2"
            >
              <Rating value={rating} fractions={2} readOnly aria-hidden />
              <span aria-hidden className="font-medium text-[#3A3A3A]">
                {product.rating.toFixed(1)}
              </span>
            </span>
            <span aria-hidden className="h-5 w-px bg-[#D9D9D9]" />
            <span>{t("reviewsCount", { count: product.reviews.length })}</span>
          </div>

          <p
            dir="auto"
            className="max-w-[560px] text-[15px] leading-relaxed text-[#616161] rtl:text-right"
          >
            {product.description}
          </p>

          <span
            className={`w-fit rounded-full px-3 py-1 text-sm font-medium ${
              outOfStock
                ? "bg-red-50 text-red-600"
                : lowStock
                  ? "bg-amber-50 text-amber-700"
                  : "bg-green-50 text-green-700"
            }`}
          >
            {outOfStock
              ? t("outOfStock")
              : lowStock
                ? t("lowStock", { count: product.stock })
                : t("inStock", { count: product.stock })}
          </span>

          <div className="flex flex-wrap items-center gap-3 border-b border-[#D9D9D9] pb-6">
            <QuantityPicker
              value={quantity}
              onChange={setQuantity}
              max={product.stock}
              disabled={outOfStock || inCart}
            />
            {inCart ? (
              <Button
                component={Link}
                href="/cart"
                size="md"
                radius="md"
                variant="outline"
                color="dark"
                leftSection={<MdCheck size={20} />}
                className="flex-1 sm:flex-none"
              >
                {t("viewInCart")}
              </Button>
            ) : (
              <Button
                onClick={handleAddToCart}
                disabled={outOfStock}
                size="md"
                radius="md"
                leftSection={<MdOutlineShoppingCart size={20} />}
                className="flex-1 bg-[#B88E2F]! hover:bg-[#a37c25]! disabled:bg-[#d8d2c8]! sm:flex-none sm:px-10!"
              >
                {outOfStock ? t("outOfStock") : t("addToCart")}
              </Button>
            )}
            <ActionIcon
              onClick={handleToggleFavorite}
              size={42}
              radius="md"
              variant="default"
              aria-pressed={isFavorite}
              aria-label={t(
                isFavorite ? "removeFromFavorites" : "addToFavorites",
              )}
            >
              {isFavorite ? (
                <MdFavorite size={22} className="text-red-500" />
              ) : (
                <MdFavoriteBorder size={22} />
              )}
            </ActionIcon>
          </div>

          <ul className="grid gap-3 sm:grid-cols-3">
            {perks.map(({ key, icon: Icon, value }) => (
              <li
                key={key}
                className="flex items-start gap-3 rounded-xl bg-[#FAF3EA] p-3"
              >
                <Icon
                  aria-hidden
                  size={22}
                  className="mt-0.5 shrink-0 text-[#B88E2F]"
                />
                <div className="min-w-0">
                  <div className="text-sm font-semibold">
                    {t(`perks.${key}`)}
                  </div>
                  <div
                    dir="auto"
                    className="text-[13px] text-[#616161] rtl:text-right"
                  >
                    {value}
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <dl className="grid grid-cols-[auto_1fr] items-center gap-x-6 gap-y-3 text-[15px] text-[#9F9F9F]">
            <dt>{t("meta.sku")}</dt>
            <dd dir="ltr" className="text-[#3A3A3A] rtl:text-right">
              {product.sku}
            </dd>
            <dt>{t("meta.category")}</dt>
            <dd className="capitalize text-[#3A3A3A]">
              {product.category.replace(/-/g, " ")}
            </dd>
            {product.brand && (
              <>
                <dt>{t("meta.brand")}</dt>
                <dd dir="auto" className="text-[#3A3A3A] rtl:text-right">
                  {product.brand}
                </dd>
              </>
            )}
            {product.tags.length > 0 && (
              <>
                <dt>{t("meta.tags")}</dt>
                <dd className="flex flex-wrap gap-2">
                  {product.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#E8E8E8] px-2.5 py-0.5 text-[13px] text-[#3A3A3A]"
                    >
                      {tag}
                    </span>
                  ))}
                </dd>
              </>
            )}
            <dt>{t("meta.share")}</dt>
            <dd className="flex items-center gap-3 text-[#3A3A3A]">
              {shareNetworks.map(({ name, icon: Icon, url }) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => handleShare(url)}
                  aria-label={t("shareOn", { network: name })}
                  className="cursor-pointer transition-colors hover:text-[#B88E2F]"
                >
                  <Icon size={18} />
                </button>
              ))}
            </dd>
          </dl>
        </div>
      </section>

      <InformationProduct product={product} />
      <CarouselProducts category={product.category} excludeId={product.id} />
    </>
  )
}
