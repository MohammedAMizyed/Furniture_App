import { Product } from "@/types/product"
import { create } from "zustand"
import { persist } from "zustand/middleware"

export type CartItem = Product & { quantity: number }

type CartState = {
  products: CartItem[]
  add: (product: Product) => void
  remove: (id: number) => void
  setQuantity: (id: number, quantity: number) => void
  reset: () => void
}

// Keep quantity between 1 and the available stock
function clampQuantity(quantity: number, stock: number) {
  const max = stock > 0 ? stock : Infinity
  return Math.min(Math.max(1, Math.floor(quantity)), max)
}

const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      products: [],

      add: (product) =>
        set((state) => {
          const exists = state.products.some((p) => p.id === product.id)

          if (exists) return state

          return {
            products: [...state.products, { ...product, quantity: 1 }],
          }
        }),

      remove: (id) =>
        set((state) => ({
          products: state.products.filter((p) => p.id !== id),
        })),

      setQuantity: (id, quantity) =>
        set((state) => ({
          products: state.products.map((p) =>
            p.id === id
              ? { ...p, quantity: clampQuantity(quantity, p.stock) }
              : p,
          ),
        })),

      reset: () => set({ products: [] }),
    }),
    {
      name: "cart",
      version: 1,
      // v0 stored plain products without a quantity
      migrate: (persisted, version) => {
        const state = persisted as { products?: CartItem[] }
        if (version === 0 && state?.products) {
          state.products = state.products.map((p) => ({
            ...p,
            quantity: p.quantity ?? 1,
          }))
        }
        return state as CartState
      },
    },
  ),
)

export function getCartTotals(products: CartItem[]) {
  return products.reduce(
    (totals, item) => ({
      count: totals.count + item.quantity,
      subtotal: totals.subtotal + item.price * item.quantity,
    }),
    { count: 0, subtotal: 0 },
  )
}

export default useCartStore
