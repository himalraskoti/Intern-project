import { useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Container from '../components/Container'
import Loader from '../components/Loader'
import ProductCard from '../components/ProductCard'
import { useAppDispatch, useAppSelector } from '../redux/hooks'
import { fetchProducts } from '../redux/slices/productsSlice'

export default function ProductsPage() {
  const dispatch = useAppDispatch()
  const { items, loading, error, page, pages } = useAppSelector((s) => s.products)
  const [params, setParams] = useSearchParams()

  const keyword = params.get('keyword') || ''
  const category = params.get('category') || ''
  const currentPage = Number(params.get('page') || 1)

  useEffect(() => {
    dispatch(fetchProducts({ keyword, category, page: currentPage }))
  }, [dispatch, keyword, category, currentPage])

  const setPage = (p: number) => {
    const next = new URLSearchParams(params)
    next.set('page', String(p))
    setParams(next)
  }

  return (
    <section className="py-10">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">Products</h1>
            <p className="mt-1 text-sm text-slate-600">
              {keyword ? (
                <>
                  Showing results for <span className="font-semibold">"{keyword}"</span>
                </>
              ) : (
                'Browse our latest items.'
              )}
            </p>
            {(keyword || category) && (
              <Link to="/products" className="mt-2 inline-flex text-sm font-semibold text-emerald-700 hover:underline">
                Clear filters
              </Link>
            )}
          </div>
        </div>

        {loading ? (
          <Loader />
        ) : error ? (
          <div className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
            {error}
          </div>
        ) : (
          <>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>

            {pages > 1 && (
              <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
                <button
                  onClick={() => setPage(Math.max(1, page - 1))}
                  disabled={page <= 1}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-900 disabled:opacity-40"
                >
                  Prev
                </button>
                {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={`rounded-xl px-3 py-2 text-sm font-semibold ${
                      p === page ? 'bg-slate-900 text-white' : 'border border-slate-200 bg-white text-slate-900'
                    }`}
                  >
                    {p}
                  </button>
                ))}
                <button
                  onClick={() => setPage(Math.min(pages, page + 1))}
                  disabled={page >= pages}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-900 disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </Container>
    </section>
  )
}

