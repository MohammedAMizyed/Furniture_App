"use client"
import { useMemo } from "react"
import { Button, Textarea, TextInput } from "@mantine/core"
import { notifications } from "@mantine/notifications"
import { zodResolver } from "@hookform/resolvers/zod"
import { isAxiosError } from "axios"
import { useTranslations } from "next-intl"
import { SubmitHandler, useForm } from "react-hook-form"
import z from "zod"
import { useSendContactMessage } from "@/hooks/useSendContactMessage"

type Translate = ReturnType<typeof useTranslations<"ContactPage.form">>

// Built from `t` so the validation messages follow the current language.
function createFormSchema(t: Translate) {
  return z.object({
    name: z.string().trim().min(3, t("validation.nameMin", { min: 3 })),
    email: z.email(t("validation.emailInvalid")),
    subject: z
      .string()
      .trim()
      .max(100, t("validation.subjectMax", { max: 100 }))
      .optional(),
    message: z
      .string()
      .trim()
      .min(10, t("validation.messageMin", { min: 10 }))
      .max(1000, t("validation.messageMax", { max: 1000 })),
  })
}
type FormSchemaType = z.infer<ReturnType<typeof createFormSchema>>

// Stable error codes the /api/contact route returns (see app/api/contact/route.ts).
// The form shows its own translated text for each one.
const SERVER_ERROR_CODES = ["INVALID_REQUEST", "VALIDATION_FAILED"] as const
type ServerErrorCode = (typeof SERVER_ERROR_CODES)[number] | "UNKNOWN"

function getServerErrorCode(error: unknown): ServerErrorCode {
  if (isAxiosError<{ code?: string }>(error)) {
    const code = error.response?.data?.code
    const known = SERVER_ERROR_CODES.find((item) => item === code)
    if (known) return known
  }
  return "UNKNOWN"
}

const inputClassNames = {
  label: "text-[16px]! font-medium! mb-2!",
  input:
    "rounded-lg! border-[#9F9F9F]! focus:border-[#B88E2F]! px-4! py-3! h-auto!",
}

// An email is always typed left-to-right, but in Arabic it should still
// line up with the other fields on the right.
const emailClassNames = {
  ...inputClassNames,
  input: `${inputClassNames.input} rtl:text-right!`,
}

export default function ContactForm() {
  const t = useTranslations("ContactPage.form")
  // Rebuilt only when the language (and so `t`) changes.
  const formSchema = useMemo(() => createFormSchema(t), [t])

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormSchemaType>({
    resolver: zodResolver(formSchema),
  })
  const { mutate, isPending } = useSendContactMessage()

  const onSubmit: SubmitHandler<FormSchemaType> = (data) => {
    mutate(data, {
      onSuccess: () => {
        notifications.show({
          title: t("success.title"),
          message: t("success.message"),
          color: "green",
          position: "top-center",
        })
        reset()
      },
      onError: (error) => {
        notifications.show({
          title: t("error.title"),
          message: t(`error.codes.${getServerErrorCode(error)}`),
          color: "red",
          position: "top-center",
        })
      },
    })
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-6"
    >
      <TextInput
        {...register("name")}
        classNames={inputClassNames}
        size="md"
        label={t("name.label")}
        placeholder={t("name.placeholder")}
        autoComplete="name"
        dir="auto"
        error={errors.name?.message}
      />
      <TextInput
        {...register("email")}
        classNames={emailClassNames}
        size="md"
        type="email"
        label={t("email.label")}
        placeholder={t("email.placeholder")}
        autoComplete="email"
        dir="ltr"
        error={errors.email?.message}
      />
      <TextInput
        {...register("subject")}
        classNames={inputClassNames}
        size="md"
        label={t("subject.label")}
        placeholder={t("subject.placeholder")}
        dir="auto"
        error={errors.subject?.message}
      />
      <Textarea
        {...register("message")}
        classNames={inputClassNames}
        size="md"
        label={t("message.label")}
        placeholder={t("message.placeholder")}
        minRows={4}
        autosize
        dir="auto"
        error={errors.message?.message}
      />
      <Button
        type="submit"
        loading={isPending}
        color="#B88E2F"
        size="md"
        className="w-full! sm:w-[237px]!"
      >
        {t("submit")}
      </Button>
    </form>
  )
}
