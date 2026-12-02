import Advantages from "@/app/components/layout/advantages"
import LandingPages from "@/app/components/layout/landing"
import type { Metadata } from "next"
import { getTranslations } from "next-intl/server"
import FavoritesView from "./components/favorites-view"

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("FavoritesPage.metadata")

  return {
    title: t("title"),
    description: t("description"),
  }
}

export default function FavoritePage() {
  return (
    <>
      <LandingPages />
      <div className="container">
        <FavoritesView />
      </div>
      <Advantages />
    </>
  )
}
