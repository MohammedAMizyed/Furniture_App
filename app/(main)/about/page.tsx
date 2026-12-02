import type { Metadata } from "next"
import { getTranslations } from "next-intl/server"
import LandingPages from "../../components/layout/landing"
import Advantages from "../../components/layout/advantages"
import OurStory from "./components/our-story"
import Stats from "./components/stats"
import OurValues from "./components/our-values"
import OurJourney from "./components/our-journey"
import OurTeam from "./components/our-team"
import CallToAction from "./components/call-to-action"

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("AboutPage.metadata")

  return {
    title: t("title"),
    description: t("description"),
  }
}

export default function AboutPage() {
  return (
    <>
      <LandingPages />
      <OurStory />
      <Stats />
      <OurValues />
      <OurJourney />
      <OurTeam />
      <CallToAction />
      <Advantages />
    </>
  )
}
