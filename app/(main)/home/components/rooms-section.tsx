import Image from "next/image"
import Link from "next/link"
import { getTranslations } from "next-intl/server"
import { MdArrowForward } from "react-icons/md"
import { rooms } from "../data"
import SectionHeading from "./section-heading"

export default async function RoomsSection() {
  const t = await getTranslations("HomePage.rooms")
  const [featured, ...others] = rooms

  return (
    <section className="overflow-hidden bg-[#FCF8F3] py-20">
      <div className="container grid items-center gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div>
          <SectionHeading
            align="start"
            label={t("label")}
            title={t("title")}
            description={t("description")}
          />
          <Link
            href="/shop"
            className="group inline-flex h-12 items-center gap-3 bg-[#B88E2F] px-8 font-semibold text-white transition-colors duration-300 hover:bg-[#a37c25]"
          >
            {t("exploreMore")}
            <MdArrowForward
              aria-hidden
              className="transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
            />
          </Link>
        </div>

        {/* One tall featured room + two stacked rooms */}
        <div className="grid grid-cols-2 gap-4 sm:gap-6">
          <RoomCard
            room={featured}
            name={t(`items.${featured.key}`)}
            count={t("itemsCount", { count: featured.count })}
            className="row-span-2 min-h-[320px] sm:min-h-[480px]"
          />
          {others.map((room) => (
            <RoomCard
              key={room.key}
              room={room}
              name={t(`items.${room.key}`)}
              count={t("itemsCount", { count: room.count })}
              className="min-h-[150px] sm:min-h-[228px]"
            />
          ))}
        </div>
      </div>
    </section>
  )
}

type RoomCardProps = {
  room: (typeof rooms)[number]
  name: string
  count: string
  className: string
}

function RoomCard({ room, name, count, className }: RoomCardProps) {
  return (
    <Link
      href="/shop"
      className={`group relative overflow-hidden rounded-2xl ${className}`}
    >
      <Image
        src={room.image}
        alt={name}
        fill
        sizes="(min-width: 1024px) 30vw, 50vw"
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/55 via-black/0 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
        <p className="text-xs text-white/80 sm:text-sm">{count}</p>
        <h3 className="text-base font-semibold sm:text-xl">{name}</h3>
      </div>
    </Link>
  )
}
