"use client"
import { Button, TextInput } from "@mantine/core"
import z from "zod"
import { SubmitHandler, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import Link from "next/link"
import { notifications } from "@mantine/notifications"
import { useTranslations } from "next-intl"
import { useMemo } from "react"
import { MdMarkEmailRead } from "react-icons/md"
import { useForgotPassword } from "@/hooks/auth/useForgotPassword"
import type { Translator } from "../../components/translator"
import FormHeading from "../../components/form-heading"
import { BRAND_COLOR, inputClassNames, linkClassName } from "@/app/components/ui/form-styles"

const createSchema = (t: Translator) =>
  z.object({
    email: z.email(t("emailInvalid")),
  })
type FormSchemaType = z.infer<ReturnType<typeof createSchema>>

export default function ForgotPasswordForm() {
  const t = useTranslations("Auth.forgotPassword")
  const tv = useTranslations("Auth.validation")
  const formSchema = useMemo(() => createSchema(tv), [tv])

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<FormSchemaType>({
    resolver: zodResolver(formSchema),
  })
  const { isPending, isSuccess, mutate, reset } = useForgotPassword()

  const onSubmit: SubmitHandler<FormSchemaType> = (values) => {
    mutate(values, {
      onError: () => {
        notifications.show({
          title: t("errorTitle"),
          message: t("errorMessage"),
          color: "red",
          position: "top-center",
        })
      },
    })
  }

  if (isSuccess)
    return (
      <div className="text-center">
        <MdMarkEmailRead aria-hidden size={56} className="mx-auto text-[#B88E2F]" />
        <h1 className="mt-4 text-2xl font-bold text-[#1F1F1F]">
          {t("checkEmailTitle")}
        </h1>
        {/* The API always returns the same generic English message,
            so the translated equivalent is shown instead */}
        <p className="mt-3 text-[15px] text-[#3A3A3A]">{t("successMessage")}</p>
        <p className="mt-2 mb-8 text-sm text-[#9F9F9F]">
          {t.rich("sentTo", {
            email: getValues("email"),
            strong: (chunks) => (
              <span dir="ltr" className="font-bold text-[#3A3A3A]">
                {chunks}
              </span>
            ),
          })}
        </p>
        <Button
          component={Link}
          href="/auth/login"
          color={BRAND_COLOR}
          size="md"
          radius="md"
          fullWidth
        >
          {t("backToLogin")}
        </Button>
        <Button
          onClick={() => reset()}
          className="mt-3"
          color={BRAND_COLOR}
          variant="subtle"
          radius="md"
          fullWidth
        >
          {t("useDifferentEmail")}
        </Button>
      </div>
    )

  return (
    <div>
      <FormHeading title={t("title")} subtitle={t("description")} />

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
        <TextInput
          {...register("email")}
          type="email"
          autoComplete="email"
          size="md"
          radius="md"
          classNames={{
            ...inputClassNames,
            // Emails are always LTR; align them with the label in Arabic
            input: `${inputClassNames.input} [direction:ltr] rtl:text-end`,
          }}
          label={t("emailLabel")}
          placeholder={t("emailPlaceholder")}
          error={errors.email?.message}
        />

        <Button
          loading={isPending}
          type="submit"
          color={BRAND_COLOR}
          size="md"
          radius="md"
          fullWidth
          className="mt-2"
        >
          {t("submit")}
        </Button>

        <div className="mt-2 space-y-2 text-center text-sm text-[#616161]">
          <p>
            {t("rememberPassword")}{" "}
            <Link className={linkClassName} href="/auth/login">
              {t("loginLink")}
            </Link>
          </p>
          <p>
            {t("noAccount")}{" "}
            <Link className={linkClassName} href="/auth/register">
              {t("registerLink")}
            </Link>
          </p>
        </div>
      </form>
    </div>
  )
}
