"use client"

// Client component: Mantine's Accordion (Accordion.Item etc.) only works on the client
import { Accordion } from "@mantine/core"
import { useTranslations } from "next-intl"
import { faqs } from "../data"
import SectionHeading from "./section-heading"

export default function FaqSection() {
  const t = useTranslations("HomePage.faq")

  return (
    <section className="bg-[#FCF8F3] py-20">
      <div className="container max-w-[820px]!">
        <SectionHeading label={t("label")} title={t("title")} />

        <Accordion
          variant="separated"
          radius="md"
          defaultValue={faqs[0].key}
          classNames={{
            item: "border-[#F0E6D8]! bg-white!",
            control: "py-2!",
            label: "font-semibold! text-start!",
            panel: "text-[#616161]",
          }}
        >
          {faqs.map((item) => (
            <Accordion.Item key={item.key} value={item.key}>
              <Accordion.Control>{t(`items.${item.key}.question`)}</Accordion.Control>
              <Accordion.Panel>{t(`items.${item.key}.answer`)}</Accordion.Panel>
            </Accordion.Item>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
