import { Skeleton } from "@mantine/core"
import { useTranslations } from "next-intl"

// Shown until the persisted favorites are loaded from localStorage
export default function FavoritesSkeleton() {
  const t = useTranslations("FavoritesPage")

  return (
    <div
      className="my-15 grid gap-10 lg:grid-cols-[1fr_320px]"
      aria-busy
      aria-label={t("loading")}
    >
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 3 }, (_, i) => (
          <Skeleton key={i} height={400} radius="lg" />
        ))}
      </div>
      <Skeleton height={260} />
    </div>
  )
}
