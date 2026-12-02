import type { Metadata } from "next"
import { getTranslations } from "next-intl/server"
import UpdateProductForm from "./components/update-product-form"
import PageHeader from "../components/page-header"

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Dashboard.updateProduct.metadata")

  return {
    title: t("title"),
    description: t("description"),
  }
}

export default async function page() {
  const t = await getTranslations("Dashboard.updateProduct")

  return (
    <>
      <PageHeader title={t("title")} subtitle={t("subtitle")} />
      <UpdateProductForm />
    </>
  )
}
