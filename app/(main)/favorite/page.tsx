import Advantages from "@/app/components/layout/advantages"
import LandingPages from "@/app/components/layout/landing"
import type { Metadata } from "next"
import FavoritesView from "./components/favorites-view"

export const metadata: Metadata = {
  title: "Favorites",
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
