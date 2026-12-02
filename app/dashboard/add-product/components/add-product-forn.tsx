"use client"
import { Alert, Button, Textarea, TextInput } from "@mantine/core"
import { z } from "zod"
import { useForm, SubmitHandler } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useTranslations } from "next-intl"
import { useAddProduct } from "@/hooks/useAddProduct"
import { useMemo, useState } from "react"
import { MdCheckCircleOutline, MdErrorOutline } from "react-icons/md"
import { BRAND_COLOR, inputClassNames } from "@/app/components/ui/form-styles"

type Translate = ReturnType<typeof useTranslations<"Dashboard.addProduct">>

// Built from `t` so validation messages follow the current language
function createFormSchema(t: Translate) {
  return z.object({
    name: z.string().min(3, t("errors.nameMin", { min: 3 })),
    price: z.string().min(1, t("errors.priceInvalid")),
    description: z.string().min(3, t("errors.descriptionMin", { min: 3 })),
  })
}

type formSchemaType = z.infer<ReturnType<typeof createFormSchema>>

export default function AddProductForm() {
  const t = useTranslations("Dashboard.addProduct")
  const tForm = useTranslations("Dashboard.form")
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle")

  const formSchema = useMemo(() => createFormSchema(t), [t])
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<formSchemaType>({
    resolver: zodResolver(formSchema),
  })

  const { mutate, isPending } = useAddProduct()
  const onSubmit: SubmitHandler<formSchemaType> = (data) => {
    setStatus("idle")
    mutate(
      {
        description: data.description,
        price: data.price,
        name: data.name,
      },
      {
        onSuccess() {
          setStatus("success")
        },
        onError(error) {
          setStatus("error")
          console.error("Error:", error)
        },
      },
    )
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
            {...register("name")}
            size="md"
            radius="md"
            classNames={inputClassNames}
            label={t("fields.name.label")}
            placeholder={t("fields.name.placeholder")}
            error={errors.name?.message}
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
        <Textarea
          {...register("description")}
          size="md"
          radius="md"
          autosize
          minRows={4}
          classNames={inputClassNames}
          label={t("fields.description.label")}
          placeholder={t("fields.description.placeholder")}
          error={errors.description?.message}
        />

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
