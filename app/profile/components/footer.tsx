"use client"
import { SiSphinx } from "react-icons/si"
import { useFormatter, useTranslations } from "next-intl"
import FooterCard from "./footer-card"
import { MeResponse } from "@/types/auth"

type Props = {
  data: MeResponse
}

type BmiCategory = "underweight" | "normal" | "overweight" | "obese"

// BMI = weight (kg) / height (m)^2, with the standard WHO categories
function getBmi(
  weightKg: number,
  heightCm: number,
): { value: number; category: BmiCategory } | null {
  const heightM = heightCm / 100
  if (!weightKg || !heightM) return null
  const bmi = weightKg / (heightM * heightM)
  const category: BmiCategory =
    bmi < 18.5
      ? "underweight"
      : bmi < 25
        ? "normal"
        : bmi < 30
          ? "overweight"
          : "obese"
  return { value: bmi, category }
}

export default function Footer({ data }: Props) {
  const t = useTranslations("ProfilePage.footer")
  const format = useFormatter()
  const bmi = getBmi(data.weight, data.height)

  return (
    <div className="glass-card rounded-3xl p-6 lg:p-8">
      <div className="flex items-center gap-2 mb-2">
        <SiSphinx color="white" aria-hidden />
        <h1 className="font-bold text-white">{t("title")}</h1>
      </div>
      <FooterCard
        label={t("hairStyle")}
        value={t("hairValue", { type: data.hair.type, color: data.hair.color })}
      />
      <FooterCard label={t("eyeColor")} value={data.eyeColor} />
      <FooterCard label={t("bloodType")} value={data.bloodGroup} />
      <FooterCard
        label={t("bmi")}
        value={
          bmi
            ? t("bmiValue", {
                value: format.number(bmi.value, {
                  minimumFractionDigits: 1,
                  maximumFractionDigits: 1,
                }),
                category: t(`bmiCategories.${bmi.category}`),
              })
            : t("notAvailable")
        }
      />
    </div>
  )
}
