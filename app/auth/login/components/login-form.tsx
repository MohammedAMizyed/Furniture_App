"use client"
import { Button, PasswordInput, TextInput } from "@mantine/core"
import z from "zod"
import { SubmitHandler, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import Link from "next/link"
import { useLogIn } from "@/hooks/auth/useLogIn"
import { notifications } from "@mantine/notifications"
import { useTranslations } from "next-intl"
import { useMemo } from "react"
import type { Translator } from "../../components/translator"
import FormHeading from "../../components/form-heading"
import { BRAND_COLOR, inputClassNames, linkClassName } from "@/app/components/ui/form-styles"

const createSchema = (t: Translator) =>
  z.object({
    username: z.string().min(3, t("usernameMin", { min: 3 })),
    password: z.string().min(6, t("passwordMin", { min: 6 })),
  })
type formSchemaType = z.infer<ReturnType<typeof createSchema>>

export default function LogInForm() {
  const t = useTranslations("Auth.login")
  const tv = useTranslations("Auth.validation")
  const formSchema = useMemo(() => createSchema(tv), [tv])

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<formSchemaType>({
    resolver: zodResolver(formSchema),
  })
  const { isPending, mutate } = useLogIn()
  const onSubmit: SubmitHandler<formSchemaType> = (data) => {
    mutate(
      { password: data.password, username: data.username, expiresInMins: 60 },
      {
        onSuccess: () => {
          notifications.show({
            title: t("successTitle"),
            message: "",
            color: "green",
            priority: 10,
            position: "top-center",
          })
          window.location.href = "/"
        },
        onError: (err) => {
          notifications.show({
            title: t("errorTitle"),
            message: t("errorMessage"),
            color: "red",
            priority: 10,
            position: "top-center",
          })
          console.log(err)
        },
      },
    )
  }

  return (
    <div>
      <FormHeading title={t("title")} subtitle={t("subtitle")} />

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
        <TextInput
          {...register("username")}
          autoComplete="username"
          size="md"
          radius="md"
          classNames={inputClassNames}
          label={t("usernameLabel")}
          placeholder={t("usernamePlaceholder")}
          error={errors.username?.message}
        />
        <PasswordInput
          {...register("password")}
          autoComplete="current-password"
          size="md"
          radius="md"
          classNames={inputClassNames}
          label={t("passwordLabel")}
          placeholder={t("passwordPlaceholder")}
          error={errors.password?.message}
        />

        <Link
          href="/auth/forgot-password"
          className={`-mt-1 self-end text-sm ${linkClassName}`}
        >
          {t("forgotPassword")}
        </Link>

        <Button
          loading={isPending}
          type="submit"
          color={BRAND_COLOR}
          size="md"
          radius="md"
          fullWidth
        >
          {t("submit")}
        </Button>

        <p className="mt-2 text-center text-sm text-[#616161]">
          {t("noAccount")}{" "}
          <Link className={linkClassName} href="/auth/register">
            {t("registerLink")}
          </Link>
        </p>
      </form>
    </div>
  )
}
