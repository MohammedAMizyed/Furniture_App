"use client"

import { Button, TextInput } from "@mantine/core"
import { notifications } from "@mantine/notifications"
import { useTranslations } from "next-intl"
import { useState } from "react"
import { z } from "zod"

const emailSchema = z.email()

export default function FooterNewsletter() {
  const t = useTranslations("Footer.newsletter")
  const [email, setEmail] = useState("")
  const [error, setError] = useState<string | null>(null)

  // There is no newsletter API yet, so this only validates and confirms in the UI
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!emailSchema.safeParse(email.trim()).success) {
      setError(t("invalidEmail"))
      return
    }

    setError(null)
    setEmail("")
    notifications.show({
      title: t("successTitle"),
      message: t("successMessage"),
      position: "top-center",
    })
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex items-start gap-2">
      <TextInput
        type="email"
        aria-label={t("placeholder")}
        placeholder={t("placeholder")}
        value={email}
        onChange={(event) => {
          setEmail(event.currentTarget.value)
          if (error) setError(null)
        }}
        error={error}
        radius="xs"
        className="min-w-0 flex-1 text-start"
      />
      <Button
        type="submit"
        radius="xs"
        className="shrink-0 bg-[#B88E2F]! hover:bg-[#a37c25]!"
      >
        {t("subscribe")}
      </Button>
    </form>
  )
}
