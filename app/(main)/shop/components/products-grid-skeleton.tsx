import { PAGE_SIZE } from "../constants"

// Grey boxes in the shape of product cards, shown while products load.
// Plain divs + Tailwind (no Mantine) so it also works in loading.tsx,
// which is a Server Component. Mirrors the layout of ProductCard.
export default function ProductsGridSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {Array.from({ length: PAGE_SIZE }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse overflow-hidden rounded-2xl border border-[#F0E6D8]"
        >
          <div className="aspect-square bg-[#F4F5F7]" />
          <div className="space-y-3 p-4">
            <div className="h-4 w-12 rounded bg-[#e8e9eb]" />
            <div className="h-5 w-3/4 rounded bg-[#e8e9eb]" />
            <div className="h-4 w-full rounded bg-[#e8e9eb]" />
            <div className="h-4 w-2/3 rounded bg-[#e8e9eb]" />
            <div className="h-6 w-1/3 rounded bg-[#e8e9eb]" />
          </div>
        </div>
      ))}
    </div>
  )
}
