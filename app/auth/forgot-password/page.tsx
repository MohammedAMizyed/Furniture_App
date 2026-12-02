import type { Metadata } from "next"
import { getTranslations } from "next-intl/server"
import AuthShell from "../components/auth-shell"
import ForgotPasswordForm from "./components/forgot-password-form"

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Auth.forgotPassword.metadata")

  return {
    title: t("title"),
    description: t("description"),
  }
}

export default async function ForgotPasswordPage() {
  const t = await getTranslations("Auth.forgotPassword")

  return (
    <AuthShell imageAlt={t("imageAlt")}>
      <ForgotPasswordForm />
    </AuthShell>
  )
}
