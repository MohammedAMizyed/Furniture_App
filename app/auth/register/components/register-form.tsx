"use client"
import Image from "next/image"
import keyLogin from "../../../../public/keyforlogin.png"
import { Button, PasswordInput, TextInput } from "@mantine/core"
import z from "zod"
import { SubmitHandler, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { notifications } from "@mantine/notifications"
import { useRegister } from "@/hooks/auth/useRegister"

export default function RegisterForm() {
  const formSchema = z.object({
    firstName: z.string().trim().min(3, "The first name must be at least 3 characters"),
    lastName: z.string().trim().min(3, "The last name must be at least 3 characters"),
    age: z
      .string()
      .trim()
      .regex(/^d+$/, "The age must be a number")
      .refine((value) => Number(value) >= 18, "You must be at least 18 years old"),
    password: z.string().min(6, "The password must be at least 6 characters"),
  })
  type formSchemaType = z.infer<typeof formSchema>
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
            title: "Account created successfully",
            message: "You can log in now",
            color: "green",
            position: "top-center",
          })
          router.push("/auth/login")
        },
        onError: () => {
          notifications.show({
            title: "Registration failed",
            message: "Something went wrong, please try again later",
            color: "red",
            position: "top-center",
          })
        },
      },
    )
  }
  return (
    <div>
      <div>
        <div className="flex justify-center">
          <Image className="w-[100px] h-[100px]" alt="" src={keyLogin} />
        </div>
        <h1 className="text-2xl my-3 font-black text-center">
          Create New Account
        </h1>
      </div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <TextInput
          {...register("firstName")}
          classNames={{
            input:
              "border-b-2! focus:border-[#B88E2F]! rounded-none! my-2 border-[#ddd]! border-black",
          }}
          className="mt-2!"
          variant=""
          size="md"
          label="First Name"
          placeholder="Enter First Name"
        />{" "}
        {errors.firstName && (
          <span className="text-red-700 text-[13px]">
            {errors.firstName.message}
          </span>
        )}
        <TextInput
          {...register("lastName")}
          classNames={{
            input:
              "border-b-2! focus:border-[#B88E2F]! rounded-none! my-2 border-[#ddd]! border-black",
          }}
          className="mt-2"
          variant=""
          size="md"
          radius="sm"
          label="Last Name"
          placeholder="Enter Last Name"
        />
        {errors.lastName && (
          <span className="text-red-700 text-[13px]">
            {errors.lastName.message}
          </span>
        )}
        <TextInput
          {...register("age")}
          classNames={{
            label: "",
            input:
              "border-b-2! duration-200 focus:border-[#B88E2F]! rounded-none! my-2 border-[#ddd]! border-black",
          }}
          className="mt-2"
          variant=""
          size="md"
          radius="sm"
          label="Age"
          placeholder="Enter Your Age"
        />
        {errors.age && (
          <span className="text-red-700 text-[13px]">{errors.age.message}</span>
        )}
        <PasswordInput
          {...register("password")}
          classNames={{ input: "border-b-2! duration-200 focus:border-[#B88E2F]! rounded-none! my-2 border-[#ddd]! border-black" }}
          className="mt-2"
          size="md"
          label="Password"
          placeholder="Enter Password"
        />
        {errors.password && (
          <span className="text-red-700 text-[13px]">
            {errors.password.message}
          </span>
        )}
        <Button
          loading={isPending}
          className="my-1!"
          type="submit"
          color="#B88E2F"
          variant={"filled"}
          w={"100%"}
        >
          Register
        </Button>
        <div>
          <Link
            href="/auth/forgot-password"
            className="block my-2 cursor-pointer font-medium text-[#B88E2F]"
          >
            Forgot My Password?
          </Link>
          <h4 className="text-center">
            Already have an account?
            <Link
              className=" cursor-pointer font-bold text-[#B88E2F]"
              href={`/auth/login`}
            >
              Log In
            </Link>
          </h4>
        </div>
      </form>
    </div>
  )
}
