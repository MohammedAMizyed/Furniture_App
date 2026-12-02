import Image from "next/image"
import Link from "next/link"
import { getTranslations } from "next-intl/server"
import { MdArrowForward } from "react-icons/md"

import landingBg from "../../../../public/landingBg.svg"

export default async function LandingHomePage() {
  const t = await getTranslations("HomePage.landing")

  return (
    <section className="relative isolate flex min-h-[calc(100svh-80px)] items-end overflow-hidden sm:items-center">
      <Image
        src={landingBg}
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover"
      />
      {/* Soft fade behind the card: bottom on mobile, right side on desktop */}
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/35 via-black/5 to-transparent sm:bg-linear-to-l sm:from-[#FFF3E3]/60 sm:via-transparent" />

      {/*
        The photo's subject (chair + plant) is on the left, so the card stays
        on the right in both languages instead of flipping with the direction.
        pb-24 on mobile leaves room for the floating language button.
      */}
      <div className="container flex w-full pt-6 pb-24 ltr:justify-end rtl:justify-start sm:py-12">
        <div className="w-full max-w-[580px] rounded-2xl border border-white/70 bg-[#FFF3E3]/95 p-6 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.35)] backdrop-blur-md motion-safe:animate-fade-up sm:p-10 lg:p-12">
          <p className="flex items-center gap-3 text-sm font-semibold text-[#333] ltr:uppercase ltr:tracking-[0.2em] rtl:text-base">
            <span aria-hidden className="h-px w-10 bg-[#B88E2F]" />
            {t("newArrival")}
          </p>

          <h2 className="mt-4 text-[32px] font-bold text-[#B88E2F] motion-safe:animate-fade-up motion-safe:[animation-delay:120ms] ltr:leading-[1.15] rtl:leading-[1.4] sm:text-5xl lg:text-[52px]">
            {t("title")}
          </h2>

          <p className="mt-4 line-clamp-3 text-base text-[#4a4a4a] motion-safe:animate-fade-up motion-safe:[animation-delay:220ms] ltr:leading-relaxed rtl:leading-loose sm:line-clamp-none sm:text-lg">
            {t("description")}
          </p>

          {/*
            A styled Link, not Mantine's <Button component={Link}>: this is a
            Server Component, and passing the Link function to a Client
            Component crashes the page. It also avoids <button> inside <a>.
          */}
          <Link
            href="/shop"
            className="group mt-8 inline-flex h-14 items-center gap-3 bg-[#B88E2F] px-10 font-bold text-white shadow-lg shadow-[#B88E2F]/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#a37c25] hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B88E2F] motion-safe:animate-fade-up motion-safe:[animation-delay:320ms] ltr:uppercase ltr:tracking-wide rtl:text-lg"
          >
            {t("buyNow")}
            <MdArrowForward
              aria-hidden
              size={20}
              className="transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  )
}
