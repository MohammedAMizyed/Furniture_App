import type { Metadata } from "next"
import { getTranslations } from "next-intl/server"
import AuthShell from "../components/auth-shell"
import RegisterForm from "./components/register-form"

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Auth.register.metadata")

  return {
    title: t("title"),
    description: t("description"),
  }
}

export default async function Register() {
  const t = await getTranslations("Auth.register")

  return (
    <AuthShell imageAlt={t("imageAlt")}>
      <RegisterForm />
    </AuthShell>
  )
}
