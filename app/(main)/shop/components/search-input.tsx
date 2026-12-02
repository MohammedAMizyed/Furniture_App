"use client"
import { useState } from "react"
import { CloseButton, TextInput } from "@mantine/core"
import { useTranslations } from "next-intl"
import { CiSearch } from "react-icons/ci"
import { useDebouncedCallback } from "@/hooks/useDebouncedCallback"

type Props = {
  defaultValue: string
  onSearch: (q: string) => void
}
export default function SearchInput({ defaultValue, onSearch }: Props) {
  const t = useTranslations("ShopPage.search")
  const [value, setValue] = useState(defaultValue)

  // If the search in the URL changes from outside this input (the back
  // button, or "Clear search"), show the new value in the input too.
  // This is React's recommended way to update state when a prop changes,
  // without useEffect: https://react.dev/learn/you-might-not-need-an-effect
  const [prevDefaultValue, setPrevDefaultValue] = useState(defaultValue)
  if (defaultValue !== prevDefaultValue) {
    setPrevDefaultValue(defaultValue)
    if (defaultValue !== value.trim()) setValue(defaultValue)
  }
  // Wait 500ms after the user stops typing before searching.
  const debouncedSearch = useDebouncedCallback(onSearch, 500)

  return (
    <TextInput
      value={value}
      onChange={(e) => {
        setValue(e.currentTarget.value)
        debouncedSearch(e.currentTarget.value.trim())
      }}
      leftSection={<CiSearch aria-hidden size={20} />}
      rightSection={
        value ? (
          <CloseButton
            aria-label={t("clear")}
            onClick={() => {
              setValue("")
              onSearch("")
            }}
          />
        ) : null
      }
      size="md"
      radius="md"
      placeholder={t("placeholder")}
      aria-label={t("label")}
      // Product names come from the API in English, so let the browser
      // pick the text direction from what the user types.
      dir="auto"
      className="w-full"
    />
  )
}
