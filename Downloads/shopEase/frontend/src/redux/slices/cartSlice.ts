import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export type CartItem = {
  product: string
  name: string
  image: string
  price: number
  qty: number
}

type ShippingAddress = {
  fullName: string
  phone: string
  address: string
  city: string
  country: string
  postalCode: string
}

type CartState = {
  items: CartItem[]
  shippingAddress: ShippingAddress | null
}

const load = <T,>(key: string, fallback: T): T => {
  const raw = localStorage.getItem(key)
  return raw ? (JSON.parse(raw) as T) : fallback
}

const initialState: CartState = {
  items: load<CartItem[]>('shopease_cart', []),
  shippingAddress: load<ShippingAddress | null>('shopease_shipping', null),
}

const persist = (state: CartState) => {
  localStorage.setItem('shopease_cart', JSON.stringify(state.items))
  localStorage.setItem('shopease_shipping', JSON.stringify(state.shippingAddress))
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action: PayloadAction<CartItem>) {
      const item = action.payload
      const existing = state.items.find((i) => i.product === item.product)
      if (existing) {
        existing.qty = existing.qty + item.qty
      } else {
        state.items.push(item)
      }
      persist(state)
    },
    updateQty(state, action: PayloadAction<{ product: string; qty: number }>) {
      const it = state.items.find((i) => i.product === action.payload.product)
      if (it) it.qty = action.payload.qty
      persist(state)
    },
    removeFromCart(state, action: PayloadAction<string>) {
      state.items = state.items.filter((i) => i.product !== action.payload)
      persist(state)
    },
    clearCart(state) {
      state.items = []
      persist(state)
    },
    saveShipping(state, action: PayloadAction<ShippingAddress>) {
      state.shippingAddress = action.payload
      persist(state)
    },
  },
})

export const { addToCart, updateQty, removeFromCart, clearCart, saveShipping } = cartSlice.actions
export default cartSlice.reducer

