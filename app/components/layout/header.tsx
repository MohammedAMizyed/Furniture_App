"use client"
import Image from "next/image"
import logo from "../../../public/Meubel House_Logos-05.svg"
import profileIcon from "../../../public/profile icon.svg"
import Link from "next/link"
import { CgProfile } from "react-icons/cg"
import { useTranslations } from "next-intl"

import {
  Button,
  HoverCard,
  HoverCardDropdown,
  HoverCardTarget,
  Popover,
  PopoverDropdown,
  PopoverTarget,
  Text,
} from "@mantine/core"
import MenuHeader from "../ui/menu-header"
import LanguageSwitcher from "../i18n/language-switcher"
import { useAuth } from "@/hooks/auth/useAuth"
import { useLocaleAttrs } from "../i18n/use-locale-attrs"
import { headerIcons, headerLinks } from "./header-items"

function AccountMenu() {
  const t = useTranslations("Header.account")
  const localeAttrs = useLocaleAttrs()
  const { isLoggedIn, logout } = useAuth()

  return (
    <Popover width={200} position="bottom" withArrow shadow="md">
      <PopoverTarget>
        <button
          type="button"
          aria-label={t("openMenu")}
          className="cursor-pointer text-[16px] font-medium"
        >
          {isLoggedIn ? (
            <CgProfile size={28} />
          ) : (
            <Image src={profileIcon} alt="" />
          )}
        </button>
      </PopoverTarget>
      <PopoverDropdown {...localeAttrs}>
        <div className="flex flex-col justify-start items-start gap-2">
          {isLoggedIn ? (
            <>
              <Button
                onClick={() => {
                  logout()
                }}
                className=" flex! w-full! justify-center!"
                color="#B88E2F"
                variant="light"
                w={"100%"}
              >
                {t("logout")}
              </Button>
              <Link className="w-full" href={`/profile`}>
                <Button
                  color="#B88E2F"
                  className=" flex! w-full! justify-center!"
                  variant="outline"
                  w={"100%"}
                >
                  <div className="flex justify-center items-center gap-1">
                    <CgProfile size={20} />
                    {t("profile")}
                  </div>
                </Button>
              </Link>
            </>
          ) : (
            <>
              <Link className="w-full!" href={`/auth/login`}>
                <Button
                  className=" flex! w-full! justify-center!"
                  color="#B88E2F"
                  variant="light"
                  w={"100%"}
                >
                  {t("login")}
                </Button>
              </Link>
              <Link className="w-full" href={`/auth/register`}>
                <Button
                  color="#B88E2F"
                  className=" flex! w-full! justify-center!"
                  variant="outline"
                  w={"100%"}
                >
                  {t("register")}
                </Button>
              </Link>
            </>
          )}
        </div>
      </PopoverDropdown>
    </Popover>
  )
}

export default function Header() {
  const t = useTranslations("Header")
  const localeAttrs = useLocaleAttrs()

  return (
    <header className="border-b border-[#E8E8E8] bg-white">
      <div className="container h-[80px] flex items-center justify-between gap-4">
        {/* Logo + brand: dir="ltr" keeps the Latin name in its natural order */}
        <Link
          href="/"
          dir="ltr"
          className="flex shrink-0 items-center gap-2"
        >
          <Image src={logo} alt={t("logoAlt")} className="h-8 w-auto" />
          <span className="text-[26px] lg:text-[32px] font-bold leading-none">
            {t("brand")}
          </span>
        </Link>

        {/* Page links from md up; below md they live in the burger menu */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-10 xl:gap-16">
          {headerLinks.map((link) => (
            <Link
              key={link.id}
              href={link.href}
              className="whitespace-nowrap text-[16px] font-medium transition-colors hover:text-[#B88E2F]"
            >
              {t(`links.${link.key}`)}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-3 lg:gap-6">
          <LanguageSwitcher compact />
          <AccountMenu />

          {/* Icons inline on large screens, inside the burger menu otherwise */}
          <div className="hidden lg:flex items-center gap-6">
            {headerIcons.map((icon) => (
              <HoverCard key={icon.id} width={200} shadow="md">
                <HoverCardTarget>
                  <Link
                    href={icon.path}
                    aria-label={t(`icons.${icon.key}`)}
                    className="flex items-center"
                  >
                    <Image src={icon.srcImg} className="max-w-25!" alt="" />
                  </Link>
                </HoverCardTarget>
                <HoverCardDropdown {...localeAttrs}>
                  <Text className="text-center" size="sm">
                    {t(`icons.${icon.key}`)}
                  </Text>
                </HoverCardDropdown>
              </HoverCard>
            ))}
          </div>

          <div className="lg:hidden">
            <MenuHeader />
          </div>
        </div>
      </div>
    </header>
  )
}
