import Image from "next/image"
import Link from "next/link"
import { NextIntlClientProvider } from "next-intl"
import { getLocale, getTranslations } from "next-intl/server"
import { MdOutlineLocationOn } from "react-icons/md"
import { getDirection, type Locale } from "@/i18n/config"
import logo from "../../../public/Meubel House_Logos-05.svg"
import FooterNewsletter from "./footer-newsletter"
import { headerLinks } from "./header-items"

const helps = [
  { id: 0, key: "payment" },
  { id: 1, key: "returns" },
  { id: 2, key: "privacy" },
] as const

const headingClass =
  "mb-6 text-[15px] font-medium text-[#9F9F9F] ltr:uppercase ltr:tracking-wider"

export default async function Footer() {
  const locale = (await getLocale()) as Locale
  const t = await getTranslations("Footer")
  // Link labels are shared with the header
  const tLinks = await getTranslations("Header.links")

  return (
    // lang/dir here so the footer flips RTL/LTR on every page, like the header.
    // The provider gives the newsletter form (client) the current locale.
    <NextIntlClientProvider>
      <footer
        lang={locale}
        dir={getDirection(locale)}
        className="border-t border-[#E8E8E8] bg-white"
      >
        <div className="container py-12 sm:py-16">
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[1.4fr_1fr_1fr_1.6fr] lg:gap-12">
            <div className="col-span-2 lg:col-span-1">
              <Link href="/" className="mb-5 flex items-center gap-2">
                <Image src={logo} alt="" className="h-8 w-auto" />
                {/* dir="ltr" keeps the dot after the name in Arabic */}
                <span className="text-[24px] font-bold" dir="ltr">
                  Funiro.
                </span>
              </Link>
              <p className="mb-5 max-w-[300px] text-[15px] text-[#616161] ltr:leading-relaxed rtl:leading-loose">
                {t("tagline")}
              </p>
              <p className="flex max-w-[300px] items-start gap-2 text-[14px] text-[#9F9F9F]">
                <MdOutlineLocationOn
                  aria-hidden
                  size={20}
                  className="mt-0.5 shrink-0 text-[#B88E2F]"
                />
                <span>
                  {t("address")}{" "}
                  <span className="block">{t("addressLine2")}</span>
                </span>
              </p>
            </div>

            <nav aria-label={t("linksTitle")}>
              <h2 className={headingClass}>{t("linksTitle")}</h2>
              <ul className="flex flex-col gap-4">
                {headerLinks.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      className="text-[16px] font-medium transition-colors hover:text-[#B88E2F]"
                    >
                      {tLinks(item.key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className={headingClass}>{t("helpTitle")}</h2>
              <ul className="flex flex-col gap-4">
                {helps.map((item) => (
                  <li key={item.id} className="text-[16px] font-medium">
                    {t(`help.${item.key}`)}
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 lg:col-span-1">
              <h2 className={headingClass}>{t("newsletterTitle")}</h2>
              <p className="mb-4 text-[15px] text-[#616161]">
                {t("newsletter.description")}
              </p>
              <FooterNewsletter />
            </div>
          </div>

          <div className="mt-12 border-t border-[#E8E8E8] pt-6 text-center text-[14px] text-[#616161] sm:text-start">
            {t.rich("copyright", {
              name: (chunks) => (
                <span className="font-bold text-[#B88E2F]" dir="ltr">
                  {chunks}
                </span>
              ),
            })}
          </div>
        </div>
      </footer>
    </NextIntlClientProvider>
  )
}
