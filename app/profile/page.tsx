import type { Metadata } from "next"
import { getTranslations } from "next-intl/server"
import ProfileView from "./components/profile-view"

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("ProfilePage.metadata")

  return {
    title: t("title"),
    description: t("description"),
  }
}

// Server page so it can export metadata; the data is fetched in the client view
export default function Page() {
  return <ProfileView />
}
