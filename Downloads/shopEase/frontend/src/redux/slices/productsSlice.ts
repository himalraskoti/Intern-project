import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import api from '../../services/api'

export type Product = {
  _id: string
  name: string
  description: string
  price: number
  category: string
  brand: string
  image: string
  countInStock: number
  rating: number
  numReviews: number
}

type ProductsState = {
  items: Product[]
  selected: Product | null
  loading: boolean
  error: string | null
  page: number
  pages: number
  keyword: string
  category: string
}

const initialState: ProductsState = {
  items: [],
  selected: null,
  loading: false,
  error: null,
  page: 1,
  pages: 1,
  keyword: '',
  category: '',
}

export const fetchProducts = createAsyncThunk(
  'products/fetch',
  async (params: { keyword?: string; category?: string; page?: number }, thunkAPI) => {
    try {
      const { data } = await api.get('/api/products', { params })
      return data as { products: Product[]; page: number; pages: number }
    } catch (e: any) {
      return thunkAPI.rejectWithValue(e?.response?.data?.message || 'Failed to load products')
    }
  }
)

export const fetchProductById = createAsyncThunk('products/getById', async (id: string, thunkAPI) => {
  try {
    const { data } = await api.get<Product>(`/api/products/${id}`)
    return data
  } catch (e: any) {
    return thunkAPI.rejectWithValue(e?.response?.data?.message || 'Failed to load product')
  }
})

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setKeyword(state, action) {
      state.keyword = action.payload
    },
    setCategory(state, action) {
      state.category = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (s) => {
        s.loading = true
        s.error = null
      })
      .addCase(fetchProducts.fulfilled, (s, a) => {
        s.loading = false
        s.items = a.payload.products
        s.page = a.payload.page
        s.pages = a.payload.pages
      })
      .addCase(fetchProducts.rejected, (s, a) => {
        s.loading = false
        s.error = (a.payload as string) || 'Failed to load products'
      })
      .addCase(fetchProductById.pending, (s) => {
        s.loading = true
        s.error = null
        s.selected = null
      })
      .addCase(fetchProductById.fulfilled, (s, a) => {
        s.loading = false
        s.selected = a.payload
      })
      .addCase(fetchProductById.rejected, (s, a) => {
        s.loading = false
        s.error = (a.payload as string) || 'Failed to load product'
      })
  },
})

export const { setKeyword, setCategory } = productsSlice.actions
export default productsSlice.reducer

