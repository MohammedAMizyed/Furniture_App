import { Button } from "@mantine/core"
import { formatPrice } from "@/utils/format-price"

type Props = {
  count: number
  subtotal: number
}

export default function CartTotals({ count, subtotal }: Props) {
  return (
    <aside className="h-fit rounded-lg bg-[#F9F1E7] p-6 lg:sticky lg:top-24">
      <h2 className="mb-6 text-center text-[32px] font-bold">Cart Totals</h2>

      <dl className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <dt className="font-medium">Items</dt>
          <dd className="text-[#9F9F9F]">{count}</dd>
        </div>
        <div className="flex items-center justify-between gap-2">
          <dt className="font-medium">Subtotal</dt>
          <dd className="text-[#9F9F9F]">{formatPrice(subtotal)}</dd>
        </div>
        <div className="flex items-center justify-between gap-2">
          <dt className="font-medium">Total</dt>
          <dd className="text-[20px] font-medium text-[#B88E2F]">
            {formatPrice(subtotal)}
          </dd>
        </div>
      </dl>

      <Button
        variant="outline"
        color="dark"
        radius="md"
        size="md"
        fullWidth
        className="mt-8"
      >
        Check Out
      </Button>
    </aside>
  )
}
