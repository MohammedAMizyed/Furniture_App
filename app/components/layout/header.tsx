"use client"
import Image from "next/image"
import logo from "../../../public/Meubel House_Logos-05.svg"
import profileIcon from "../../../public/profile icon.svg"
import Link from "next/link"
import { CgProfile } from "react-icons/cg"
import { useTranslations } from "next-intl"

import {
  Button,
  Group,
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
    <div className="">
      <div className="h-[80px] flex justify-between items-center gap-1">
        <div className="flex-1/3 cursor-pointer flex justify-start items-center gap-2">
          <Link href={"/"}>
            <Image src={logo} alt={t("logoAlt")} />
          </Link>
          <span className="text-[34px] font-bold ">{t("brand")}</span>
        </div>
        <div className="sm:hidden ">
          <div className="flex justify-center items-center gap-1">
            <LanguageSwitcher compact />
            <AccountMenu />
            <MenuHeader />
          </div>
        </div>
        <div className="hidden sm:block flex-2/3">
          <div className="flex justify-between items-center">
            <div className="flex-1/2 flex justify-center items-center gap-18.75">
              {headerLinks.map((link) => {
                return (
                  <div
                    className="cursor-pointer text-[16px] font-medium"
                    key={link.id}
                  >
                    <Link href={link.href}>{t(`links.${link.key}`)}</Link>
                  </div>
                )
              })}
            </div>

            <div className="hidden sm:flex items-center gap-2 lg:hidden">
              <LanguageSwitcher compact />
              <AccountMenu />
              <MenuHeader />
            </div>
            <div className="  hidden lg:block flex-1/2">
              <div className=" flex justify-end items-center gap-12">
                <LanguageSwitcher compact />
                <AccountMenu />

                {headerIcons.map((icon) => {
                  return (
                    <div
                      className="cursor-pointer text-[16px] font-medium"
                      key={icon.id}
                    >
                      <Group justify="center">
                        <HoverCard width={200} shadow="md">
                          <HoverCardTarget>
                            <Link
                              href={icon.path}
                              aria-label={t(`icons.${icon.key}`)}
                            >
                              <Image
                                src={icon.srcImg}
                                className=" max-w-25!"
                                alt=""
                              />
                            </Link>
                          </HoverCardTarget>
                          <HoverCardDropdown {...localeAttrs}>
                            <Text className="text-center" size="sm">
                              {t(`icons.${icon.key}`)}
                            </Text>
                          </HoverCardDropdown>
                        </HoverCard>
                      </Group>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
