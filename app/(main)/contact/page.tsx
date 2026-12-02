import type { Metadata } from "next"
import Image, { type StaticImageData } from "next/image"
import { useTranslations } from "next-intl"
import { getTranslations } from "next-intl/server"
import LandingPages from "@/app/components/layout/landing"
import Advantages from "@/app/components/layout/advantages"
import locationIcon from "../../../public/location.svg"
import phoneIcon from "../../../public/phone.svg"
import timeIcon from "../../../public/timeIcon.svg"
import ContactForm from "./components/form"

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("ContactPage.metadata")

  return {
    title: t("title"),
    description: t("description"),
  }
}

type InfoLine = {
  label?: string
  value: string
  // Phone numbers stay left-to-right in Arabic too.
  ltr?: boolean
}

export default function ContactPage() {
  const t = useTranslations("ContactPage")

  const locations: {
    id: string
    icon: StaticImageData
    title: string
    lines: InfoLine[]
  }[] = [
    {
      id: "address",
      icon: locationIcon,
      title: t("info.address.title"),
      lines: [{ value: t("info.address.line") }],
    },
    {
      id: "phone",
      icon: phoneIcon,
      title: t("info.phone.title"),
      lines: [
        { label: t("info.phone.mobile"), value: "+(84) 546-6789", ltr: true },
        { label: t("info.phone.hotline"), value: "+(84) 456-6789", ltr: true },
      ],
    },
    {
      id: "time",
      icon: timeIcon,
      title: t("info.time.title"),
      lines: [
        { value: t("info.time.weekdays") },
        { value: t("info.time.weekend") },
      ],
    },
  ]

  return (
    <>
      <LandingPages />

      <section className="container my-12 sm:my-20">
        <div className="text-center mx-auto max-w-[700px] mb-10 sm:mb-16">
          <h1 className="text-[28px] sm:text-[36px] font-semibold">
            {t("heading")}
          </h1>
          <p className="text-[14px] sm:text-[16px] font-normal text-[#9F9F9F] mt-2 rtl:leading-loose">
            {t("intro")}
          </p>
        </div>

        {/* Mobile: info on top, form under it. From md up: side by side. */}
        <div className="flex flex-col md:flex-row gap-10 lg:gap-20 max-w-[1050px] mx-auto">
          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-1 md:w-[300px] md:shrink-0 content-start">
            {locations.map((item) => (
              <div className="flex items-start gap-4" key={item.id}>
                <Image
                  src={item.icon}
                  alt=""
                  className="w-6 h-6 mt-1 shrink-0"
                />
                <div className="text-start">
                  <h2 className="text-[20px] sm:text-[24px] font-medium">
                    {item.title}
                  </h2>
                  {item.lines.map((line) => (
                    <p key={line.value} className="text-[15px] sm:text-[16px]">
                      {line.label && <>{line.label}: </>}
                      {line.ltr ? (
                        <span dir="ltr" className="inline-block">
                          {line.value}
                        </span>
                      ) : (
                        line.value
                      )}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="flex-1 min-w-0">
            <ContactForm />
          </div>
        </div>
      </section>

      <Advantages />
    </>
  )
}
