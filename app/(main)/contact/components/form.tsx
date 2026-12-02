"use client"
import { Button, Textarea, TextInput } from "@mantine/core"
import { notifications } from "@mantine/notifications"
import { zodResolver } from "@hookform/resolvers/zod"
import { SubmitHandler, useForm } from "react-hook-form"
import z from "zod"
import { useSendContactMessage } from "@/hooks/useSendContactMessage"

// Defined outside the component so it isn't recreated on every render.
const formSchema = z.object({
  name: z.string().trim().min(3, "Your name must be at least 3 characters"),
  email: z.email("Please enter a valid email address"),
  subject: z.string().trim().max(100, "The subject is too long").optional(),
  message: z
    .string()
    .trim()
    .min(10, "Your message must be at least 10 characters")
    .max(1000, "Your message must be less than 1000 characters"),
})
type FormSchemaType = z.infer<typeof formSchema>

const inputClassNames = {
  label: "text-[16px]! font-medium! mb-2!",
  input:
    "rounded-lg! border-[#9F9F9F]! focus:border-[#B88E2F]! px-4! py-3! h-auto!",
}

export default function ContactForm() {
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
          title: "Message sent successfully",
          message: "Thank you! We will get back to you soon.",
          color: "green",
          position: "top-center",
        })
        reset()
      },
      onError: () => {
        notifications.show({
          title: "Could not send your message",
          message: "Something went wrong, please try again later",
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
        label="Your name"
        placeholder="John Smith"
        autoComplete="name"
        error={errors.name?.message}
      />
      <TextInput
        {...register("email")}
        classNames={inputClassNames}
        size="md"
        type="email"
        label="Email address"
        placeholder="john@example.com"
        autoComplete="email"
        error={errors.email?.message}
      />
      <TextInput
        {...register("subject")}
        classNames={inputClassNames}
        size="md"
        label="Subject"
        placeholder="This is optional"
        error={errors.subject?.message}
      />
      <Textarea
        {...register("message")}
        classNames={inputClassNames}
        size="md"
        label="Message"
        placeholder="Hi! I'd like to ask about..."
        minRows={4}
        autosize
        error={errors.message?.message}
      />
      <Button
        type="submit"
        loading={isPending}
        color="#B88E2F"
        size="md"
        className="w-full! sm:w-[237px]!"
      >
        Submit
      </Button>
    </form>
  )
}
