import Image from "next/image"
import Link from "next/link"
import { getTranslations } from "next-intl/server"
import { offer } from "../data"

export default async function SpecialOffer() {
  const t = await getTranslations("HomePage.offer")

  return (
    <section className="container my-20">
      <div className="grid overflow-hidden rounded-3xl bg-[#2F2A24] text-white md:grid-cols-2">
        <div className="flex flex-col justify-center gap-5 p-8 sm:p-12">
          <span className="w-fit rounded-full bg-[#B88E2F] px-4 py-1 text-sm font-semibold">
            {t("label")}
          </span>
          <h2 className="text-[30px] font-bold sm:text-[40px] ltr:leading-tight rtl:leading-snug">
            {t("title")}
          </h2>
          <p className="text-white/75 ltr:leading-relaxed rtl:leading-loose">
            {t("description")}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/shop"
              className="inline-flex h-12 items-center bg-white px-8 font-semibold text-[#2F2A24] transition-colors duration-300 hover:bg-[#FFF3E3]"
            >
              {t("shopNow")}
            </Link>
            <p className="text-sm text-white/75">
              {t("codeLabel")}{" "}
              <span
                dir="ltr"
                className="rounded-md border border-dashed border-[#B88E2F] px-3 py-1 font-mono font-bold tracking-widest text-[#E8C778]"
              >
                {offer.code}
              </span>
            </p>
          </div>
        </div>

        <div className="relative min-h-[260px] md:min-h-[420px]">
          <Image
            src={offer.image}
            alt={t("imageAlt")}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
          <div
            aria-hidden
            className="absolute top-6 flex h-24 w-24 rotate-[-8deg] flex-col items-center justify-center rounded-full bg-[#B88E2F] font-bold shadow-xl ltr:right-6 rtl:left-6"
          >
            <span className="text-3xl leading-none">30%</span>
            <span className="text-xs">{t("badgeOff")}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
