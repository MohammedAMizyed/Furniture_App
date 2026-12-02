"use client"
import Image from "next/image"
import keyLogin from "../../../../public/keyforlogin.png"
import { Button, TextInput } from "@mantine/core"
import z from "zod"
import { SubmitHandler, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import Link from "next/link"
import { notifications } from "@mantine/notifications"
import { useForgotPassword } from "@/hooks/auth/useForgotPassword"

const formSchema = z.object({
  email: z.email("Please enter a valid email address"),
})
type FormSchemaType = z.infer<typeof formSchema>

export default function ForgotPasswordForm() {
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<FormSchemaType>({
    resolver: zodResolver(formSchema),
  })
  const { isPending, isSuccess, data, mutate, reset } = useForgotPassword()

  const onSubmit: SubmitHandler<FormSchemaType> = (values) => {
    mutate(values, {
      onError: () => {
        notifications.show({
          title: "Something went wrong",
          message: "Please try again later",
          color: "red",
          position: "top-center",
        })
      },
    })
  }

  return (
    <div>
      <div>
        <div className="flex justify-center">
          <Image className="w-[100px] h-[100px]" alt="" src={keyLogin} />
        </div>
        <h1 className="text-2xl my-5 font-black text-center">
          Forgot Your Password?
        </h1>
      </div>

      {isSuccess ? (
        <div className="text-center">
          <p className="text-[15px] my-3">{data.message}</p>
          <p className="text-[13px] text-[#9F9F9F] mb-5">
            Sent to <span className="font-bold">{getValues("email")}</span>.
            Check your inbox and spam folder.
          </p>
          <Button
            component={Link}
            href="/auth/login"
            color="#B88E2F"
            variant="filled"
            w={"100%"}
          >
            Back To Log In
          </Button>
          <Button
            onClick={() => reset()}
            className="my-3!"
            color="#B88E2F"
            variant="subtle"
            w={"100%"}
          >
            Use a different email
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <p className="text-[14px] text-[#616161] text-center">
            Enter the email linked to your account and we&apos;ll send you a
            link to reset your password.
          </p>
          <TextInput
            {...register("email")}
            type="email"
            autoComplete="email"
            classNames={{
              input:
                "border-b-2! focus:border-[#B88E2F]! rounded-none! my-2 border-[#ddd]! border-black",
            }}
            className="mt-5"
            size="md"
            label="Email"
            placeholder="Enter Your Email"
          />
          {errors.email && (
            <span className="text-red-700 text-[13px]">
              {errors.email.message}
            </span>
          )}
          <Button
            loading={isPending}
            className="my-5!"
            type="submit"
            color="#B88E2F"
            variant="filled"
            w={"100%"}
          >
            Send Reset Link
          </Button>

          <h4 className="text-center">
            Remember your password?{" "}
            <Link
              className="cursor-pointer font-bold text-[#B88E2F]"
              href="/auth/login"
            >
              Log In
            </Link>
          </h4>
          <h4 className="text-center my-2">
            Don&apos;t have an account?{" "}
            <Link
              className="cursor-pointer font-bold text-[#B88E2F]"
              href="/auth/register"
            >
              Create New Account
            </Link>
          </h4>
        </form>
      )}
    </div>
  )
}
