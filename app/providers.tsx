"use client"
import { DirectionProvider, MantineProvider } from "@mantine/core"
import { Notifications } from "@mantine/notifications"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { ReactQueryDevtools } from "@tanstack/react-query-devtools"
import { useState } from "react"

type Props = {
  children: React.ReactNode
  /** Text direction of the current locale, set on <html> by the root layout */
  dir: "ltr" | "rtl"
}

export default function Providers({ children, dir }: Props) {
  const [queryClient] = useState(() => new QueryClient())

  return (
    // key: remount Mantine's direction state when the language changes
    <DirectionProvider key={dir} initialDirection={dir} detectDirection={false}>
      <MantineProvider>
        <QueryClientProvider client={queryClient}>
          <Notifications position={dir === "rtl" ? "bottom-left" : "bottom-right"} />

          {children}

          <ReactQueryDevtools initialIsOpen={false} />
        </QueryClientProvider>
      </MantineProvider>
    </DirectionProvider>
  )
}
