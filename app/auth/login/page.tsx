import type { Metadata } from "next"
import { getTranslations } from "next-intl/server"
import AuthShell from "../components/auth-shell"
import LogInForm from "./components/login-form"

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Auth.login.metadata")

  return {
    title: t("title"),
    description: t("description"),
  }
}

export default async function LogIn() {
  const t = await getTranslations("Auth.login")

  return (
    <AuthShell imageAlt={t("imageAlt")}>
      <LogInForm />
    </AuthShell>
  )
}
