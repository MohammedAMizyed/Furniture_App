// 12 fits nicely in rows of 1, 2, 3 and 4 cards.
export const PAGE_SIZE = 12

export const SORT_OPTIONS = [
  { value: "relevance", label: "Best match" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "rating-desc", label: "Top rated" },
  { value: "title-asc", label: "Name: A to Z" },
] as const

export type SortValue = (typeof SORT_OPTIONS)[number]["value"]

// Turns "price-desc" into { sortBy: "price", order: "desc" } for the API.
export function parseSort(value: SortValue) {
  if (value === "relevance") return {}
  const [sortBy, order] = value.split("-") as [string, "asc" | "desc"]
  return { sortBy, order }
}

export function isSortValue(value: string | null): value is SortValue {
  return SORT_OPTIONS.some((option) => option.value === value)
}
