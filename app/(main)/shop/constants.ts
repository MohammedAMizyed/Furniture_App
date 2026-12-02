// 12 fits nicely in rows of 1, 2, 3 and 4 cards.
export const PAGE_SIZE = 12

// Labels live in the messages files (ShopPage.toolbar.sortOptions.<labelKey>).
export const SORT_OPTIONS = [
  { value: "relevance", labelKey: "relevance" },
  { value: "price-asc", labelKey: "priceAsc" },
  { value: "price-desc", labelKey: "priceDesc" },
  { value: "rating-desc", labelKey: "ratingDesc" },
  { value: "title-asc", labelKey: "titleAsc" },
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
