import { SiSphinx } from "react-icons/si"
import FooterCard from "./footer-card"
import { MeResponse } from "@/types/auth"

type Props = {
  data: MeResponse
}

// BMI = weight (kg) / height (m)^2, with the standard WHO categories
function getBmi(weightKg: number, heightCm: number) {
  const heightM = heightCm / 100
  if (!weightKg || !heightM) return "N/A"
  const bmi = weightKg / (heightM * heightM)
  const category =
    bmi < 18.5
      ? "Underweight"
      : bmi < 25
        ? "Normal"
        : bmi < 30
          ? "Overweight"
          : "Obese"
  return `${bmi.toFixed(1)} (${category})`
}

export default function Footer({ data }: Props) {
  return (
    <div className="glass-card rounded-3xl p-6 lg:p-8">
      <div className="flex items-center gap-2 mb-2">
        <SiSphinx color="white" />
        <h1 className="font-bold text-white">Physical Traits</h1>
      </div>
      <FooterCard
        label="Hair Style"
        value={`${data.hair.type}, ${data.hair.color}`}
      />
      <FooterCard label="Eye Color" value={data.eyeColor} />
      <FooterCard label="Blood Type" value={data.bloodGroup} />
      <FooterCard label="BMI Index" value={getBmi(data.weight, data.height)} />
    </div>
  )
}
