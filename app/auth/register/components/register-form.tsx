"use client"
import { Button, PasswordInput, TextInput } from "@mantine/core"
import z from "zod"
import { SubmitHandler, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { notifications } from "@mantine/notifications"
import { useTranslations } from "next-intl"
import { useMemo } from "react"
import { useRegister } from "@/hooks/auth/useRegister"
import type { Translator } from "../../components/translator"
import FormHeading from "../../components/form-heading"
import { BRAND_COLOR, inputClassNames, linkClassName } from "@/app/components/ui/form-styles"

const createSchema = (t: Translator) =>
  z.object({
    firstName: z.string().trim().min(3, t("firstNameMin", { min: 3 })),
    lastName: z.string().trim().min(3, t("lastNameMin", { min: 3 })),
    age: z
      .string()
      .trim()
      .regex(/^d+$/, t("ageNumber"))
      .refine((value) => Number(value) >= 18, t("ageMin", { min: 18 })),
    password: z.string().min(6, t("passwordMin", { min: 6 })),
  })
type formSchemaType = z.infer<ReturnType<typeof createSchema>>

export default function RegisterForm() {
  const t = useTranslations("Auth.register")
  const tv = useTranslations("Auth.validation")
  const formSchema = useMemo(() => createSchema(tv), [tv])

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<formSchemaType>({
    resolver: zodResolver(formSchema),
  })

  const { isPending, mutate } = useRegister()
  const router = useRouter()
  const onSubmit: SubmitHandler<formSchemaType> = (data) => {
    mutate(
      {
        ...data,
        age: Number(data.age),
        // The username is built from the first and last name, e.g. "John Smith" -> "johnsmith"
        username: (data.firstName + data.lastName)
          .toLowerCase()
          .replace(/s+/g, ""),
      },
      {
        onSuccess: () => {
          notifications.show({
            title: t("successTitle"),
            message: t("successMessage"),
            color: "green",
            position: "top-center",
          })
          router.push("/auth/login")
        },
        onError: () => {
          notifications.show({
            title: t("errorTitle"),
            message: t("errorMessage"),
            color: "red",
            position: "top-center",
          })
        },
      },
    )
  }

  return (
    <div>
      <FormHeading title={t("title")} subtitle={t("subtitle")} />

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextInput
            {...register("firstName")}
            autoComplete="given-name"
            size="md"
            radius="md"
            classNames={inputClassNames}
            label={t("firstNameLabel")}
            placeholder={t("firstNamePlaceholder")}
            error={errors.firstName?.message}
          />
          <TextInput
            {...register("lastName")}
            autoComplete="family-name"
            size="md"
            radius="md"
            classNames={inputClassNames}
            label={t("lastNameLabel")}
            placeholder={t("lastNamePlaceholder")}
            error={errors.lastName?.message}
          />
        </div>
        <TextInput
          {...register("age")}
          inputMode="numeric"
          size="md"
          radius="md"
          classNames={inputClassNames}
          label={t("ageLabel")}
          placeholder={t("agePlaceholder")}
          error={errors.age?.message}
        />
        <PasswordInput
          {...register("password")}
          autoComplete="new-password"
          size="md"
          radius="md"
          classNames={inputClassNames}
          label={t("passwordLabel")}
          placeholder={t("passwordPlaceholder")}
          error={errors.password?.message}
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

        <p className="mt-2 text-center text-sm text-[#616161]">
          {t("haveAccount")}{" "}
          <Link className={linkClassName} href="/auth/login">
            {t("loginLink")}
          </Link>
        </p>
      </form>
    </div>
  )
}
