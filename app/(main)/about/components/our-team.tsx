import { getLocale, getTranslations } from "next-intl/server"
import { team } from "../data"

// Turns "Sarah Johnson" into "SJ" so we can show initials instead of a photo.
// The space keeps Arabic initials from joining into one word ("س ج").
function getInitials(name: string, separator: string) {
  return name
    .split(" ")
    .map((word) => word[0])
    .join(separator)
    .toUpperCase()
}

export default async function OurTeam() {
  const t = await getTranslations("AboutPage.team")
  const separator = (await getLocale()) === "ar" ? " " : ""

  return (
    <section className="container my-20">
      <div className="text-center max-w-[600px] mx-auto mb-12">
        <h2 className="text-[32px] sm:text-[40px] font-bold">{t("title")}</h2>
        <p className="text-[16px] text-[#9F9F9F] mt-2">{t("subtitle")}</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {team.map((member) => {
          const name = t(`members.${member.key}.name`)
          return (
            <div
              key={member.key}
              className="text-center p-6 rounded-2xl bg-[#F4F5F7] hover:bg-[#F9F1E7] duration-300"
            >
              <div className="w-24 h-24 mx-auto rounded-full bg-[#B88E2F] text-white flex items-center justify-center text-[28px] font-bold mb-4">
                {getInitials(name, separator)}
              </div>
              <h3 className="text-[20px] font-semibold">{name}</h3>
              <div className="text-[#B88E2F] font-medium text-[15px] mb-2">
                {t(`members.${member.key}.role`)}
              </div>
              <p className="text-[14px] text-[#616161]">
                {t(`members.${member.key}.bio`)}
              </p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
