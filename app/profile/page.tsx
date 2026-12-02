"use client"
import { useMe } from "@/hooks/auth/useMe"
import Header from "./components/header"
import Footer from "./components/footer"
import { Button } from "@mantine/core"
import Link from "next/link"
export default function Page() {
  const { data, isLoading, isError, error } = useMe()

  if (isLoading)
    return (
      <div className="flex justify-center items-center h-screen font-bold text-4xl animate-pulse">
        Loading...
      </div>
    )
  if (isError)
    return (
      <div className="flex justify-center items-center h-screen font-bold text-3xl animate-pulse">
        Error: {error?.message}
      </div>
    )
  if (!data)
    return (
      <div className="font-bold flex justify-center items-center text-4xl h-screen">
        There is no data
      </div>
    )
  return (
    // Full-width dark background; the container only limits the content width
    <div className="min-h-screen bg-[#0b0f19]">
      <div className="container py-6 sm:py-10">
        <div className="flex justify-end mb-4">
          <Button component={Link} href="/" variant="outline" c="white">
            Home
          </Button>
        </div>
        <Header data={data} />
        <Footer data={data} />
      </div>
    </div>
  )
}
