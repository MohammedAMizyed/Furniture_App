type Props = {
  label: string
  title: string
  description?: string
  align?: "center" | "start"
}

// Small gold label + big title, shared by the home page sections
export default function SectionHeading({
  label,
  title,
  description,
  align = "center",
}: Props) {
  const centered = align === "center"

  return (
    <div
      className={
        centered ? "mx-auto mb-12 max-w-[640px] text-center" : "mb-8 max-w-[560px]"
      }
    >
      <p
        className={`flex items-center gap-3 text-sm font-semibold text-[#B88E2F] ltr:uppercase ltr:tracking-[0.2em] ${centered ? "justify-center" : ""}`}
      >
        <span aria-hidden className="h-px w-8 bg-[#B88E2F]" />
        {label}
        {centered && <span aria-hidden className="h-px w-8 bg-[#B88E2F]" />}
      </p>
      <h2 className="mt-3 text-[30px] font-bold sm:text-[40px] ltr:leading-tight rtl:leading-snug">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base text-[#616161] ltr:leading-relaxed rtl:leading-loose">
          {description}
        </p>
      )}
    </div>
  )
}
