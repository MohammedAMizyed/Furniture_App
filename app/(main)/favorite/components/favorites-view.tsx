"use client"

import usePersistHydrated from "@/hooks/usePersistHydrated"
import useCartStore from "@/stores/useCart"
import useFavorite from "@/stores/useFavorite"
import { Product } from "@/types/product"
import { notifications } from "@mantine/notifications"
import { useTranslations } from "next-intl"
import EmptyFavorites from "./empty-favorites"
import FavoriteCard from "./favorite-card"
import FavoritesSkeleton from "./favorites-skeleton"
import FavoriteSummary from "./favorite-summary"

export default function FavoritesView() {
  const t = useTranslations("FavoritesPage")
  const favoritesHydrated = usePersistHydrated(useFavorite)
  const cartHydrated = usePersistHydrated(useCartStore)

  const favorites = useFavorite((state) => state.products)
  const removeFavorite = useFavorite((state) => state.delete)
  const clearFavorites = useFavorite((state) => state.reset)
  const cartProducts = useCartStore((state) => state.products)
  const addToCart = useCartStore((state) => state.add)

  if (!favoritesHydrated || !cartHydrated) return <FavoritesSkeleton />
  if (favorites.length === 0) return <EmptyFavorites />

  const cartIds = new Set(cartProducts.map((item) => item.id))
  const notInCart = favorites.filter((product) => !cartIds.has(product.id))

  const handleAddToCart = (product: Product) => {
    addToCart(product)
    notifications.show({
      title: t("notifications.addedToCart"),
      message: product.title,
      position: "top-center",
    })
  }

  const handleAddAllToCart = () => {
    notInCart.forEach((product) => addToCart(product))
    notifications.show({
      title: t("notifications.addedToCart"),
      message: t("notifications.movedToCart", { count: notInCart.length }),
      position: "top-center",
    })
  }

  const handleRemove = (product: Product) => {
    removeFavorite(product.id)
    notifications.show({
      title: t("notifications.removed"),
      message: product.title,
      position: "top-center",
    })
  }

  const handleClear = () => {
    clearFavorites()
    notifications.show({
      title: t("notifications.clearedTitle"),
      message: t("notifications.clearedMessage"),
      position: "top-center",
    })
  }

  return (
    <div className="my-15 grid gap-10 lg:grid-cols-[1fr_320px]">
      <ul
        aria-label={t("listLabel")}
        className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
      >
        {favorites.map((product) => (
          <FavoriteCard
            key={product.id}
            product={product}
            inCart={cartIds.has(product.id)}
            onAddToCart={() => handleAddToCart(product)}
            onRemove={() => handleRemove(product)}
          />
        ))}
      </ul>

      <FavoriteSummary
        count={favorites.length}
        notInCartCount={notInCart.length}
        onAddAllToCart={handleAddAllToCart}
        onClear={handleClear}
      />
    </div>
  )
}
