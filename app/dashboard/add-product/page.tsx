import type { Metadata } from "next"
import { getTranslations } from "next-intl/server"
import AddProductForm from "./components/add-product-forn"
import PageHeader from "../components/page-header"

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Dashboard.addProduct.metadata")

  return {
    title: t("title"),
    description: t("description"),
  }
}

export default async function page() {
  const t = await getTranslations("Dashboard.addProduct")

  return (
    <>
      <PageHeader title={t("title")} subtitle={t("subtitle")} />
      <AddProductForm />
    </>
  )
}
