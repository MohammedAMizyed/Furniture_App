"use client"
import { useTranslations } from "next-intl"
import { MdAdd, MdRemove } from "react-icons/md"

type Props = {
  value: number
  onChange: (value: number) => void
  max: number
  disabled?: boolean
}

// − value + (flips with the page direction, like the rest of the row)
export default function QuantityPicker({
  value,
  onChange,
  max,
  disabled,
}: Props) {
  const t = useTranslations("ProductPage")
  const limit = max > 0 ? max : 1
  const buttonClass =
    "flex size-10 cursor-pointer items-center justify-center rounded-md transition-colors hover:bg-[#F9F1E7] disabled:cursor-not-allowed disabled:opacity-40"

  return (
    <div
      role="group"
      aria-label={t("quantity")}
      className="flex h-[42px] items-center rounded-md border border-[#9F9F9F] px-1"
    >
      <button
        type="button"
        aria-label={t("decrease")}
        disabled={disabled || value <= 1}
        onClick={() => onChange(Math.max(1, value - 1))}
        className={buttonClass}
      >
        <MdRemove size={18} />
      </button>
      <span
        aria-live="polite"
        className="w-8 text-center font-medium tabular-nums"
      >
        {value}
      </span>
      <button
        type="button"
        aria-label={t("increase")}
        disabled={disabled || value >= limit}
        onClick={() => onChange(Math.min(limit, value + 1))}
        className={buttonClass}
      >
        <MdAdd size={18} />
      </button>
    </div>
  )
}
