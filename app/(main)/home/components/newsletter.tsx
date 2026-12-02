"use client"

import { Button, TextInput } from "@mantine/core"
import { notifications } from "@mantine/notifications"
import { useTranslations } from "next-intl"
import { useState } from "react"
import { MdOutlineEmail } from "react-icons/md"
import { z } from "zod"

const emailSchema = z.email()

export default function Newsletter() {
  const t = useTranslations("HomePage.newsletter")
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
    <section className="container my-20">
      <div className="rounded-3xl bg-[#FFF3E3] px-6 py-12 text-center sm:px-12">
        <MdOutlineEmail aria-hidden size={40} className="mx-auto text-[#B88E2F]" />
        <h2 className="mt-4 text-[28px] font-bold sm:text-[36px]">{t("title")}</h2>
        <p className="mx-auto mt-3 max-w-[520px] text-[#616161] ltr:leading-relaxed rtl:leading-loose">
          {t("description")}
        </p>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mx-auto mt-8 flex max-w-[520px] flex-col gap-3 sm:flex-row sm:items-start"
        >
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
            size="md"
            radius="xs"
            className="flex-1 text-start"
          />
          <Button
            type="submit"
            size="md"
            radius="xs"
            className="bg-[#B88E2F]! px-8! hover:bg-[#a37c25]!"
          >
            {t("subscribe")}
          </Button>
        </form>
        <p className="mt-4 text-sm text-[#9F9F9F]">{t("privacy")}</p>
      </div>
    </section>
  )
}
