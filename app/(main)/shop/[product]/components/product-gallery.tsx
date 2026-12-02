"use client"
import { useTranslations } from "next-intl"
import Image from "next/image"
import { useState } from "react"

type Props = { images: string[]; title: string }

export default function ProductGallery({ images, title }: Props) {
  const t = useTranslations("ProductPage.gallery")
  const [active, setActive] = useState(0)
  const current = images[active] ?? images[0]

  return (
    <div className="flex flex-col-reverse gap-4 sm:flex-row">
      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-1 sm:flex-col sm:overflow-visible sm:pb-0">
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(index)}
              aria-label={t("show", { index: index + 1 })}
              aria-pressed={index === active}
              className={`relative size-20 shrink-0 cursor-pointer overflow-hidden rounded-xl bg-[#F9F1E7] ring-2 transition ${
                index === active
                  ? "ring-[#B88E2F]"
                  : "ring-transparent hover:ring-[#e3cfa4]"
              }`}
            >
              <Image src={src} alt="" fill sizes="80px" className="object-contain p-1.5" />
            </button>
          ))}
        </div>
      )}

      <div className="relative aspect-square flex-1 overflow-hidden rounded-2xl bg-[#F9F1E7]">
        {current && (
          <Image
            key={current}
            src={current}
            alt={t("main", { title, index: active + 1, total: images.length })}
            fill
            priority
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-contain p-6"
          />
        )}
      </div>
    </div>
  )
}
