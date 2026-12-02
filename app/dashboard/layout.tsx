import type { Metadata } from "next"
import { getTranslations } from "next-intl/server"
import SideBar from "./components/side-bar"

type Props = {
  children: React.ReactNode
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Dashboard.metadata")
  const tRoot = await getTranslations("Metadata")

  return {
    // A plain string here would drop the root "%s | Furniro" template for child pages
    title: { default: t("title"), template: tRoot("titleTemplate") },
    description: t("description"),
  }
}

// Flex follows <html dir>, so the sidebar sits on the start side (right in RTL).
// The root layout already renders <main>, so this is a plain div.
export default function DashboardLayout({ children }: Props) {
  return (
    <div className="flex min-h-dvh flex-col bg-[#FAF7F2] md:flex-row">
      <SideBar />
      <div className="min-w-0 flex-1 px-4 py-6 sm:px-8 sm:py-10">
        <div className="mx-auto max-w-[960px]">{children}</div>
      </div>
    </div>
  )
}
