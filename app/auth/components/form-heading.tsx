type Props = {
  title: string
  subtitle?: string
}

// Title + short description shown above every auth form
export default function FormHeading({ title, subtitle }: Props) {
  return (
    <div className="mb-8">
      <h1 className="text-2xl font-bold text-[#1F1F1F] sm:text-3xl">{title}</h1>
      {subtitle && (
        <p className="mt-2 text-sm text-[#616161] ltr:leading-relaxed rtl:leading-loose">
          {subtitle}
        </p>
      )}
    </div>
  )
}
