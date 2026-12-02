import type { Metadata } from "next"
import { Cairo, Geist, Geist_Mono, Poppins } from "next/font/google"
import { NextIntlClientProvider } from "next-intl"
import { getLocale, getTranslations } from "next-intl/server"

import "./globals.css"
import "@mantine/core/styles.css"
// ‼️ import notifications styles after core package styles
import "@mantine/notifications/styles.css"
import Providers from "./providers"

import { mantineHtmlProps } from "@mantine/core"
import { getDirection, type Locale } from "@/i18n/config"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
})

// Poppins has no Arabic glyphs; used when lang="ar" (see globals.css)
const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arabic",
})

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Metadata")

  return {
    title: { default: t("title"), template: t("titleTemplate") },
    description: t("description"),
  }
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const locale = (await getLocale()) as Locale
  const dir = getDirection(locale)

  return (
    <html
      lang={locale}
      dir={dir}
      {...mantineHtmlProps}
      className={`${geistSans.variable} ${geistMono.variable} ${cairo.variable} h-full antialiased`}
    >
      <body className={`flex min-h-full flex-col ${poppins.className}`}>
        {/* Gives every client component the current locale's messages */}
        <NextIntlClientProvider>
          <Providers dir={dir}>
            <main className="flex-1">{children}</main>
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
