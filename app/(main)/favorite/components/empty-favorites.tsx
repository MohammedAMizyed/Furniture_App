import { Button } from "@mantine/core"
import { useTranslations } from "next-intl"
import Link from "next/link"
import { MdFavoriteBorder } from "react-icons/md"

export default function EmptyFavorites() {
  const t = useTranslations("FavoritesPage.empty")

  return (
    <div className="flex flex-col items-center justify-center gap-4 py-20 text-center">
      <MdFavoriteBorder aria-hidden size={64} className="text-[#B88E2F]" />
      <h2 className="text-3xl font-bold">{t("title")}</h2>
      <p className="text-[#9F9F9F]">{t("description")}</p>
      <Button
        component={Link}
        href="/shop"
        radius="xs"
        size="md"
        className="bg-[#B88E2F]!"
      >
        {t("browse")}
      </Button>
    </div>
  )
}
