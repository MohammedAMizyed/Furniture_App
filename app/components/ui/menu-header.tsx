"use client"
import {
  Group,
  HoverCard,
  HoverCardDropdown,
  HoverCardTarget,
  Menu,
  MenuDivider,
  MenuDropdown,
  MenuItem,
  MenuLabel,
  MenuTarget,
  Text,
} from "@mantine/core"

import Image from "next/image"
import Link from "next/link"
import { useTranslations } from "next-intl"
import { FiList } from "react-icons/fi"
import { useLocaleAttrs } from "../i18n/use-locale-attrs"
import { headerIcons, headerLinks } from "../layout/header-items"

export default function MenuHeader() {
  const t = useTranslations("Header")
  const localeAttrs = useLocaleAttrs()

  return (
    <Menu shadow="md" width={200}>
      <MenuTarget>
        <button
          type="button"
          aria-label={t("menu.open")}
          className="cursor-pointer mx-2"
        >
          <FiList size={29} />
        </button>
      </MenuTarget>

      <MenuDropdown {...localeAttrs}>
        <MenuLabel>{t("menu.application")}</MenuLabel>

        {headerIcons.map((icon) => {
          return (
            <MenuItem
              className="cursor-pointer text-[16px] font-medium"
              key={icon.id}
            >
              <Link href={icon.path} aria-label={t(`icons.${icon.key}`)}>
                <Group justify="center">
                  <HoverCard width={200} shadow="md">
                    <HoverCardTarget>
                      <Image
                        src={icon.srcImg}
                        className=" max-w-25!"
                        alt=""
                      />
                    </HoverCardTarget>
                    <div className="hidden lg:block">
                      <HoverCardDropdown
                        {...localeAttrs}
                        className="hidden! lg:block!"
                      >
                        <Text className="text-center" size="sm">
                          {t(`icons.${icon.key}`)}
                        </Text>
                      </HoverCardDropdown>
                    </div>
                  </HoverCard>
                </Group>
              </Link>
            </MenuItem>
          )
        })}

        <MenuDivider />
        <div className="block sm:hidden ">
          <MenuLabel>{t("menu.pages")}</MenuLabel>
          {headerLinks.map((link) => {
            return (
              <MenuItem
                className="cursor-pointer text-[16px] font-medium"
                key={link.id}
              >
                <Link href={link.href}>{t(`links.${link.key}`)}</Link>
              </MenuItem>
            )
          })}
        </div>
      </MenuDropdown>
    </Menu>
  )
}
