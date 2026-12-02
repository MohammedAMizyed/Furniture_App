"use client"
import { useRef } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { Pagination, Select } from "@mantine/core"
import { useTranslations } from "next-intl"
import { useProductsBySearch } from "@/hooks/useProductsBySearch"
import {
  isSortValue,
  PAGE_SIZE,
  parseSort,
  SORT_OPTIONS,
  SortValue,
} from "../constants"
import Products from "./products"
import SearchInput from "./search-input"

// The search, page and sort live in the URL (e.g. /shop?q=chair&page=2&sort=price-asc)
// instead of useState, so a filtered page can be shared or refreshed,
// and the browser's back button works.
export default function ShopProducts() {
  const t = useTranslations("ShopPage")
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const listTopRef = useRef<HTMLDivElement>(null)

  const q = searchParams.get("q") ?? ""
  const page = Math.max(1, Number(searchParams.get("page")) || 1)
  const sortParam = searchParams.get("sort")
  const sort: SortValue = isSortValue(sortParam) ? sortParam : "relevance"

  const { data, isPending, isError, isPlaceholderData, isFetching, refetch } =
    useProductsBySearch({
      q,
      limit: PAGE_SIZE,
      skip: (page - 1) * PAGE_SIZE,
      ...parseSort(sort),
    })

  const total = data?.total ?? 0
  const totalPages = Math.ceil(total / PAGE_SIZE)
  const from = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1
  const to = Math.min(page * PAGE_SIZE, total)

  // Changes some URL params and keeps the others.
  // Default values are removed so the URL stays short and clean.
  const updateParams = (changes: Record<string, string | number | null>) => {
    const params = new URLSearchParams(searchParams.toString())
    for (const [key, value] of Object.entries(changes)) {
      const isDefault =
        value === null ||
        value === "" ||
        (key === "page" && value === 1) ||
        (key === "sort" && value === "relevance")
      if (isDefault) params.delete(key)
      else params.set(key, String(value))
    }
    const query = params.toString()
    router.push(query ? `${pathname}?${query}` : pathname, { scroll: false })
  }

  const handlePageChange = (newPage: number) => {
    updateParams({ page: newPage })
    listTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <section className="container my-10">
      {/* Toolbar: search + results count + sort. Stacks on small screens. */}
      <div
        ref={listTopRef}
        className="scroll-mt-24 bg-[#F9F1E7] rounded-xl p-4 mb-8 flex flex-col md:flex-row md:items-center gap-4"
      >
        <div className="md:w-[400px]">
          <SearchInput
            defaultValue={q}
            // A new search starts again from page 1.
            onSearch={(value) => updateParams({ q: value, page: 1 })}
          />
        </div>

        <p className="text-[15px] text-[#616161] md:flex-1" aria-live="polite">
          {isPending
            ? t("toolbar.loading")
            : t("toolbar.results", { from, to, total })}
        </p>

        <Select
          aria-label={t("toolbar.sortLabel")}
          data={SORT_OPTIONS.map((option) => ({
            value: option.value,
            label: t(`toolbar.sortOptions.${option.labelKey}`),
          }))}
          value={sort}
          onChange={(value) => {
            if (isSortValue(value)) updateParams({ sort: value, page: 1 })
          }}
          allowDeselect={false}
          size="md"
          radius="md"
          className="md:w-[220px]"
        />
      </div>

      <Products
        products={data?.products}
        isPending={isPending}
        isError={isError}
        isUpdating={isPlaceholderData && isFetching}
        onRetry={() => refetch()}
        onClearSearch={() => updateParams({ q: null, page: 1 })}
      />

      {totalPages > 1 && (
        <div className="flex justify-center mt-10">
          <Pagination
            color="#B88E2F"
            value={page}
            onChange={handlePageChange}
            total={totalPages}
            siblings={1}
            boundaries={1}
            // Mantine already flips the arrow icons in RTL (mantine-rotate-rtl).
            getControlProps={(control) => ({
              "aria-label": t(`pagination.${control}`),
            })}
            getItemProps={(item) => ({
              "aria-label": t("pagination.page", { page: item }),
            })}
          />
        </div>
      )}
    </section>
  )
}
