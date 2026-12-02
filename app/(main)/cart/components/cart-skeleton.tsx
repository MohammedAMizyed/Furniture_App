import { Skeleton } from "@mantine/core"

// Shown until the persisted cart is loaded from localStorage
export default function CartSkeleton() {
  return (
    <div className="my-15 grid gap-10 lg:grid-cols-[1fr_360px]" aria-busy>
      <div className="space-y-4">
        <Skeleton height={40} />
        {Array.from({ length: 3 }, (_, i) => (
          <Skeleton key={i} height={90} />
        ))}
      </div>
      <Skeleton height={300} />
    </div>
  )
}
