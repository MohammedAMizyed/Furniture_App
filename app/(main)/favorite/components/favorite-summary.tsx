import { Button } from "@mantine/core"

type Props = {
  count: number
  notInCartCount: number
  onAddAllToCart: () => void
  onClear: () => void
}

export default function FavoriteSummary({
  count,
  notInCartCount,
  onAddAllToCart,
  onClear,
}: Props) {
  return (
    <aside className="h-fit rounded-lg bg-[#F9F1E7] p-6 lg:sticky lg:top-24">
      <h2 className="mb-6 text-center text-[32px] font-bold">Favorites</h2>

      <dl className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <dt className="font-medium">Saved items</dt>
          <dd className="text-[#9F9F9F]">{count}</dd>
        </div>
        <div className="flex items-center justify-between gap-2">
          <dt className="font-medium">Not in cart yet</dt>
          <dd className="text-[#9F9F9F]">{notInCartCount}</dd>
        </div>
      </dl>

      <div className="mt-8 flex flex-col gap-3">
        <Button
          onClick={onAddAllToCart}
          disabled={notInCartCount === 0}
          variant="outline"
          color="dark"
          radius="md"
          size="md"
          fullWidth
        >
          Add All To Cart
        </Button>
        <Button onClick={onClear} variant="subtle" color="red" fullWidth>
          Clear Favorites
        </Button>
      </div>
    </aside>
  )
}
