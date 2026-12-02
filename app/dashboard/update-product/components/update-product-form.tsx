"use client"
import { useUpdateProduct } from "@/hooks/useUpdateProduct"
import { zodResolver } from "@hookform/resolvers/zod"
import { Alert, Button, TextInput } from "@mantine/core"
import { useTranslations } from "next-intl"
import { useMemo, useState } from "react"
import { useForm, type SubmitHandler } from "react-hook-form"
import { MdCheckCircleOutline, MdErrorOutline } from "react-icons/md"
import z from "zod"
import { BRAND_COLOR, inputClassNames } from "@/app/components/ui/form-styles"

type Translate = ReturnType<typeof useTranslations<"Dashboard.updateProduct">>

// Built from `t` so validation messages follow the current language
function createFormSchema(t: Translate) {
  return z.object({
    title: z.string().min(1, t("errors.titleRequired")),
    price: z.string().min(1, t("errors.priceRequired")),
  })
}

type formSchemaType = z.infer<ReturnType<typeof createFormSchema>>

export default function UpdateProductForm() {
  const t = useTranslations("Dashboard.updateProduct")
  const tForm = useTranslations("Dashboard.form")
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle")

  const formSchema = useMemo(() => createFormSchema(t), [t])
  const {
    register,
    reset,
    formState: { errors },
    handleSubmit,
  } = useForm<formSchemaType>({
    resolver: zodResolver(formSchema),
  })
  const { mutate, isPending } = useUpdateProduct()

  const onSubmit: SubmitHandler<formSchemaType> = (data) => {
    setStatus("idle")
    mutate(data, {
      onSuccess() {
        setStatus("success")
      },
      onError(error) {
        setStatus("error")
        console.error("Error:", error)
      },
    })
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-2xl border border-[#EDE6DA] bg-white p-5 shadow-sm sm:p-8"
    >
      <div className="flex flex-col gap-5">
        <div className="grid gap-5 sm:grid-cols-[2fr_1fr]">
          <TextInput
            {...register("title")}
            size="md"
            radius="md"
            classNames={inputClassNames}
            label={t("fields.title.label")}
            placeholder={t("fields.title.placeholder")}
            error={errors.title?.message}
          />
          <TextInput
            {...register("price")}
            inputMode="decimal"
            size="md"
            radius="md"
            classNames={inputClassNames}
            leftSection={<span className="text-sm text-[#9F9F9F]">$</span>}
            label={t("fields.price.label")}
            placeholder={t("fields.price.placeholder")}
            error={errors.price?.message}
          />
        </div>

        {status === "success" && (
          <Alert color="green" radius="md" icon={<MdCheckCircleOutline size={20} />}>
            {t("success")}
          </Alert>
        )}
        {status === "error" && (
          <Alert color="red" radius="md" icon={<MdErrorOutline size={20} />}>
            {tForm("error")}
          </Alert>
        )}

        <div className="flex flex-col-reverse gap-3 border-t border-[#EDE6DA] pt-5 sm:flex-row sm:justify-end">
          <Button
            type="button"
            variant="default"
            size="md"
            radius="md"
            onClick={() => {
              reset()
              setStatus("idle")
            }}
          >
            {tForm("reset")}
          </Button>
          <Button type="submit" color={BRAND_COLOR} size="md" radius="md" loading={isPending}>
            {t("submit")}
          </Button>
        </div>
      </div>
    </form>
  )
}
