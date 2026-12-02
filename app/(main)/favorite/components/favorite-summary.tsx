import { Button } from "@mantine/core"
import { useTranslations } from "next-intl"

type Props = {
  count: number
  notInCartCount: number
  onAddAllToCart: () => void
  onClear: () => void
}

export default function FavoriteSummary({
  count,
  notInCartCount,
  onAddAllToCart,
  onClear,
}: Props) {
  const t = useTranslations("FavoritesPage.summary")

  return (
    <aside className="h-fit rounded-lg bg-[#F9F1E7] p-6 lg:sticky lg:top-24">
      <h2 className="mb-6 text-center text-[32px] font-bold">{t("title")}</h2>

      <dl className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <dt className="font-medium">{t("saved")}</dt>
          <dd className="text-[#9F9F9F]">{t("itemsCount", { count })}</dd>
        </div>
        <div className="flex items-center justify-between gap-2">
          <dt className="font-medium">{t("notInCart")}</dt>
          <dd className="text-[#9F9F9F]">
            {t("itemsCount", { count: notInCartCount })}
          </dd>
        </div>
      </dl>

      <div className="mt-8 flex flex-col gap-3">
        <Button
          onClick={onAddAllToCart}
          disabled={notInCartCount === 0}
          variant="outline"
          color="dark"
          radius="md"
          size="md"
          fullWidth
        >
          {t("addAll")}
        </Button>
        <Button onClick={onClear} variant="subtle" color="red" fullWidth>
          {t("clear")}
        </Button>
      </div>
    </aside>
  )
}
