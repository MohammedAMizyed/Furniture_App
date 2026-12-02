import { Skeleton } from "@mantine/core"
import HeroSection from "./hero-section"

// Same layout as ProductDetails so the page doesn't jump when data arrives
export default function ProductSkeleton() {
  return (
    <>
      <HeroSection />
      <div className="container grid gap-10 py-10 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col-reverse gap-4 sm:flex-row">
          <div className="flex gap-3 sm:flex-col">
            {Array.from({ length: 4 }, (_, i) => (
              <Skeleton key={i} className="size-20! rounded-xl!" />
            ))}
          </div>
          <Skeleton className="aspect-square! flex-1 rounded-2xl!" />
        </div>
        <div className="flex flex-col gap-4">
          <Skeleton h={40} w="80%" />
          <Skeleton h={28} w="30%" />
          <Skeleton h={16} w="40%" />
          <Skeleton h={70} />
          <Skeleton h={48} w="60%" />
          <Skeleton h={90} />
        </div>
      </div>
    </>
  )
}
