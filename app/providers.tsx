"use client"
import { MantineProvider } from "@mantine/core"
import { Notifications } from "@mantine/notifications"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { ReactQueryDevtools } from "@tanstack/react-query-devtools"
import { NextIntlClientProvider } from "next-intl"
import { useState } from "react"
import enMessages from "@/messages/en.json"

// Pages that are not translated yet (shop, product page...) still render shared
// components like ProductCard, so they get English by default. Translated pages
// wrap their content in <LocalizedPage>, whose provider overrides this one.
const defaultMessages = { ProductCard: enMessages.ProductCard }

export default function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient())

  return (
    <MantineProvider>
      <NextIntlClientProvider
        locale="en"
        messages={defaultMessages}
        timeZone="UTC"
      >
        <QueryClientProvider client={queryClient}>
          <Notifications />

          {children}

          <ReactQueryDevtools initialIsOpen={false} />
        </QueryClientProvider>
      </NextIntlClientProvider>
    </MantineProvider>
  )
}
