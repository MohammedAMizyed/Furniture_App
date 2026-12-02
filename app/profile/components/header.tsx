"use client"
import { MeResponse } from "@/types/auth"
import { useFormatter, useTranslations } from "next-intl"
import MetricCard from "./metric-card"
import {
  FaDroplet,
  FaEye,
  FaRulerVertical,
  FaWeightScale,
} from "react-icons/fa6"
type Props = {
  data: MeResponse
}

// The API sends dates like "1996-5-30"; parse them as UTC so the day never shifts
function parseBirthDate(value: string) {
  const [year, month, day] = value.split("-").map(Number)
  if (!year || !month || !day) return null
  return new Date(Date.UTC(year, month - 1, day))
}

export default function Header({ data }: Props) {
  const t = useTranslations("ProfilePage.header")
  const format = useFormatter()

  const birthDate = parseBirthDate(data.birthDate)
  const formattedBirthDate = birthDate
    ? format.dateTime(birthDate, { dateStyle: "medium", timeZone: "UTC" })
    : data.birthDate

  return (
    <div>
      <div className="glass-card rounded-3xl p-6 lg:p-8 mb-8 relative overflow-hidden glow-effect">
        <div className="absolute -end-20 -top-20 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -start-20 -bottom-20 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-center text-center sm:text-start lg:text-center gap-6">
            <div className="relative group">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r rtl:bg-gradient-to-l from-cyan-400 to-blue-600 opacity-70 blur group-hover:opacity-100 transition duration-500" />

              <img
                src={data.image}
                alt={t("avatarAlt", {
                  name: `${data.firstName} ${data.lastName}`,
                })}
                className="relative w-36 h-36 lg:w-44 lg:h-44 object-cover rounded-2xl border-2 border-white/20 shadow-2xl bg-slate-800"
              />
              <div className="absolute bottom-2 end-2 bg-slate-900/90 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10 text-xs font-mono text-cyan-400 shadow-md">
                {t("id", {
                  id: format.number(data.id, { minimumIntegerDigits: 2 }),
                })}
              </div>
            </div>
            <div>
              <div className="inline-block px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-mono text-xs uppercase tracking-wider rtl:tracking-normal mb-2">
                {t("badge")}
              </div>
              <h2 className="text-3xl font-extrabold text-white tracking-tight rtl:tracking-normal">
                {data.firstName} {data.lastName}
              </h2>
              {/* Username and email are always Latin, so keep them LTR */}
              <p dir="ltr" className="text-slate-400 text-sm font-mono mt-1">
                @{data.username} &bull; {data.email}
              </p>
              <div className="flex items-center justify-center sm:justify-start lg:justify-center gap-2 mt-3 text-xs text-slate-400">
                <span className="px-2.5 py-1 rounded-md glass-panel">
                  {t("birthDate", { date: formattedBirthDate, age: data.age })}
                </span>
                <span className="px-2.5 py-1 rounded-md glass-panel">
                  {t("gender", { gender: data.gender })}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <MetricCard
              icon={FaDroplet}
              iconColor="text-red-400"
              label={t("metrics.bloodGroup.label")}
              value={data.bloodGroup}
              sub={
                data.bloodGroup === "O-"
                  ? t("metrics.bloodGroup.universalDonor")
                  : data.bloodGroup === "AB+"
                    ? t("metrics.bloodGroup.universalRecipient")
                    : t("metrics.bloodGroup.default")
              }
            />
            <MetricCard
              icon={FaRulerVertical}
              iconColor="text-cyan-400"
              label={t("metrics.height.label")}
              value={format.number(data.height, {
                style: "unit",
                unit: "centimeter",
              })}
              sub={t("metrics.height.sub")}
            />
            <MetricCard
              icon={FaWeightScale}
              iconColor="text-emerald-400"
              label={t("metrics.weight.label")}
              value={format.number(data.weight, {
                style: "unit",
                unit: "kilogram",
              })}
              sub={t("metrics.weight.sub")}
            />
            <MetricCard
              icon={FaEye}
              iconColor="text-emerald-400"
              label={t("metrics.eyeColor.label")}
              value={data.eyeColor}
              sub={t("metrics.eyeColor.sub", {
                color: data.hair.color,
                type: data.hair.type,
              })}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
