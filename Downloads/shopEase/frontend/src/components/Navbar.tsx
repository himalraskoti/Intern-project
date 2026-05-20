import { Link, NavLink, useNavigate, useSearchParams } from 'react-router-dom'
import { Search, ShoppingCart, LogOut, Shield } from 'lucide-react'
import Container from './Container'
import { useAppDispatch, useAppSelector } from '../redux/hooks'
import { logout } from '../redux/slices/authSlice'

const categories = ['All', 'Electronics', 'Fashion', 'Home']

export default function Navbar() {
  const { items } = useAppSelector((s) => s.cart)
  const { user } = useAppSelector((s) => s.auth)
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const [params] = useSearchParams()

  const currentKeyword = params.get('keyword') || ''

  const onSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const keyword = String(fd.get('keyword') || '').trim()
    const category = String(fd.get('category') || 'All')

    const qs = new URLSearchParams()
    if (keyword) qs.set('keyword', keyword)
    if (category && category !== 'All') qs.set('category', category)

    navigate(`/products?${qs.toString()}`)
  }

  return (
    <header className="sticky top-0 z-40 border-b bg-white/80 backdrop-blur">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2 font-bold text-slate-900">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white">
              S
            </span>
            <span>ShopEase</span>
          </Link>

          <form onSubmit={onSearch} className="hidden md:flex flex-1 items-center gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                name="keyword"
                defaultValue={currentKeyword}
                placeholder="Search products..."
                className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-slate-900/10"
              />
            </div>
            <select
              name="category"
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-900/10"
              defaultValue="All"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <button className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800">
              Search
            </button>
          </form>

          <nav className="flex items-center gap-2">
            <NavLink
              to="/products"
              className={({ isActive }) =>
                `hidden sm:inline-flex rounded-xl px-3 py-2 text-sm font-medium ${
                  isActive ? 'bg-slate-100 text-slate-900' : 'text-slate-600 hover:bg-slate-100'
                }`
              }
            >
              Products
            </NavLink>

            <Link
              to="/cart"
              className="relative inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
            >
              <ShoppingCart className="h-4 w-4" />
              <span className="hidden sm:inline">Cart</span>
              {items.length > 0 && (
                <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-600 px-1 text-[11px] font-bold text-white">
                  {items.reduce((sum, i) => sum + i.qty, 0)}
                </span>
              )}
            </Link>

            {!user ? (
              <div className="hidden sm:flex items-center gap-2">
                <NavLink
                  to="/login"
                  className={({ isActive }) =>
                    `rounded-xl px-3 py-2 text-sm font-medium ${
                      isActive ? 'bg-slate-100 text-slate-900' : 'text-slate-600 hover:bg-slate-100'
                    }`
                  }
                >
                  Login
                </NavLink>
                <NavLink
                  to="/register"
                  className="rounded-xl bg-slate-900 px-3 py-2 text-sm font-semibold text-white hover:bg-slate-800"
                >
                  Register
                </NavLink>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                {user.isAdmin && (
                  <Link
                    to="/admin"
                    className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
                  >
                    <Shield className="h-4 w-4" />
                    <span className="hidden sm:inline">Management</span>
                  </Link>
                )}
                <Link
                  to="/dashboard"
                  className="hidden sm:inline-flex rounded-xl px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
                >
                  {user.name}
                </Link>
                <button
                  onClick={() => dispatch(logout())}
                  className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
                >
                  <LogOut className="h-4 w-4" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </div>
            )}
          </nav>
        </div>
      </Container>
    </header>
  )
}

