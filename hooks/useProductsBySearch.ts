import { productsServices } from "@/services/products"
import { keepPreviousData, useQuery } from "@tanstack/react-query"

type Props = {
  q: string
  limit: number
  skip: number
  sortBy?: string
  order?: "asc" | "desc"
}
export const useProductsBySearch = ({ q, limit, skip, sortBy, order }: Props) => {
  return useQuery({
    queryKey: ["productsBySearch", q, limit, skip, sortBy, order],
    queryFn: () =>
      productsServices.getBySearch({ q, limit, skip, sortBy, order }),
    // Keep showing the old page while the next one loads, instead of a blank screen.
    placeholderData: keepPreviousData,
    staleTime: 1000 * 60,
  })
}
