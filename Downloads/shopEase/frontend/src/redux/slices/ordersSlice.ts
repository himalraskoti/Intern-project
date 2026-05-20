import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import api from '../../services/api'

export type Order = {
  _id: string
  createdAt: string
  totalPrice: number
  isDelivered: boolean
  isPaid: boolean
}

type OrdersState = {
  items: Order[]
  loading: boolean
  error: string | null
}

const initialState: OrdersState = {
  items: [],
  loading: false,
  error: null,
}

export const fetchMyOrders = createAsyncThunk('orders/my', async (_, thunkAPI) => {
  try {
    const { data } = await api.get<Order[]>('/api/orders/my')
    return data
  } catch (e: any) {
    return thunkAPI.rejectWithValue(e?.response?.data?.message || 'Failed to load orders')
  }
})

export const placeOrder = createAsyncThunk('orders/place', async (payload: any, thunkAPI) => {
  try {
    const { data } = await api.post('/api/orders', payload)
    return data
  } catch (e: any) {
    return thunkAPI.rejectWithValue(e?.response?.data?.message || 'Checkout failed')
  }
})

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMyOrders.pending, (s) => {
        s.loading = true
        s.error = null
      })
      .addCase(fetchMyOrders.fulfilled, (s, a) => {
        s.loading = false
        s.items = a.payload
      })
      .addCase(fetchMyOrders.rejected, (s, a) => {
        s.loading = false
        s.error = (a.payload as string) || 'Failed to load orders'
      })
  },
})

export default ordersSlice.reducer

