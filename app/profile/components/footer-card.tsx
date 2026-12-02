export default function FooterCard({
  label,
  value,
}: {
  label: string
  value: string
}) {
  return (
    <div className="my-2 flex justify-between items-center gap-2">
      <div className="text-[#ddd]">{label}</div>
      {/* bdi keeps values like "A+" in their own direction inside RTL text */}
      <bdi className="text-white">{value}</bdi>
    </div>
  )
}
