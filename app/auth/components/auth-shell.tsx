import Image from "next/image"
import Link from "next/link"
import { getTranslations } from "next-intl/server"
import { MdArrowBack } from "react-icons/md"
import bgImg from "../../../public/loginBg.png"
import logo from "../../../public/Meubel House_Logos-05.svg"
import LanguageSwitcher from "../../components/i18n/language-switcher"

type Props = {
  children: React.ReactNode
  /** Alt text for the side image */
  imageAlt: string
}

/**
 * Shared layout for the login, register and forgot-password pages.
 * The page grows with its content (min-h-dvh, no overflow-hidden), so long
 * forms scroll instead of being cut off on small screens.
 */
export default async function AuthShell({ children, imageAlt }: Props) {
  const t = await getTranslations("Auth.shell")
  const tHeader = await getTranslations("Header")

  return (
    <div className="flex min-h-dvh flex-col bg-[#FFF3E3]">
      <header className="mx-auto flex w-full max-w-[1040px] items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Image src={logo} alt={tHeader("logoAlt")} className="h-7 w-auto" />
          <span className="text-2xl font-bold" dir="ltr">
            {tHeader("brand")}
          </span>
        </Link>

        <div className="flex items-center gap-1 sm:gap-3">
          <Link
            href="/"
            className="flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-medium text-[#3A3A3A] transition-colors hover:bg-white/70"
          >
            <MdArrowBack aria-hidden size={18} className="rtl:rotate-180" />
            <span className="hidden sm:inline">{t("backHome")}</span>
            <span className="sm:hidden">{t("home")}</span>
          </Link>
          <LanguageSwitcher compact />
        </div>
      </header>

      <div className="flex flex-1 items-start justify-center px-4 pb-10 sm:items-center sm:px-6">
        <div className="grid w-full max-w-[1000px] overflow-hidden rounded-3xl bg-white shadow-xl md:grid-cols-2">
          <div className="flex flex-col justify-center px-5 py-8 text-start sm:px-10 sm:py-12">
            {children}
          </div>

          {/* Decorative side image, hidden on phones to keep the form first */}
          <div className="relative hidden min-h-[560px] md:block">
            <Image
              src={bgImg}
              alt={imageAlt}
              fill
              sizes="500px"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-8 text-white">
              <p className="text-2xl font-bold">{t("tagline")}</p>
              <p className="mt-2 text-sm text-white/85 ltr:leading-relaxed rtl:leading-loose">
                {t("taglineText")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
