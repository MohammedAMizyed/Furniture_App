type Props = {
  title: string
  subtitle?: string
}

// Title + short description at the top of every dashboard page
export default function PageHeader({ title, subtitle }: Props) {
  return (
    <header className="mb-6 sm:mb-8">
      <h1 className="text-2xl font-bold text-[#1F1F1F] sm:text-3xl">{title}</h1>
      {subtitle && (
        <p className="mt-2 text-sm text-[#616161] ltr:leading-relaxed rtl:leading-loose sm:text-base">
          {subtitle}
        </p>
      )}
    </header>
  )
}
