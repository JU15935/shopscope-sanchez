import { useCallback, useMemo, useState } from 'react'
import { useAuth } from './hooks/useAuth'
import { useProducts } from './hooks/useProducts'
import { useCategories } from './hooks/useCategories'
import { LoginForm } from './components/LoginForm'
import { ProductCard } from './components/ProductCard'
import { CategoryFilter } from './components/CategoryFilter'
import { ProductDetail } from './components/ProductDetail'
import { IconSun, IconMoon, IconHeart, IconLogout, IconShoppingBag, IconArrowLeft, IconArrowRight } from './components/Icons'

function App() {
  const { token, login, logout } = useAuth()
  const [dark, setDark] = useState(false)
  const [favorites, setFavorites] = useState<number[]>([])
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [category, setCategory] = useState<string | undefined>(undefined)
  const [page, setPage] = useState(1)

  const { products, total, loading, error, refetch, LIMIT } = useProducts(
    token ?? '', category, page, logout
  )
  const { categories } = useCategories(token ?? '')

  const toggleFavorite = useCallback((id: number) => {
    setFavorites(prev =>
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    )
  }, [])

  const handleCategorySelect = (slug: string | undefined) => {
    setCategory(slug)
    setPage(1)
  }

  const favCount = useMemo(() => favorites.length, [favorites])
  const totalPages = Math.ceil(total / LIMIT)

  if (!token) {
    return <LoginForm onLogin={login} dark={dark} />
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${dark ? 'bg-zinc-950' : 'bg-slate-50'}`}>
      {selectedId !== null && (
        <ProductDetail
          id={selectedId}
          token={token}
          onClose={() => setSelectedId(null)}
          dark={dark}
        />
      )}

      <header className={`sticky top-0 z-40 px-6 py-4 flex items-center justify-between border-b backdrop-blur-md transition-colors duration-300 ${dark ? 'bg-zinc-950/80 border-zinc-800' : 'bg-white/80 border-slate-100'}`}>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-xl flex items-center justify-center shadow-md shadow-indigo-500/30">
            <IconShoppingBag className="w-4 h-4 text-white" />
          </div>
          <span className={`text-lg font-display font-bold tracking-tight ${dark ? 'text-white' : 'text-slate-900'}`}>ShopScope</span>
        </div>

        <div className="flex items-center gap-3">
          <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${dark ? 'bg-zinc-800 text-rose-400' : 'bg-rose-50 text-rose-500'}`}>
            <IconHeart className="w-3.5 h-3.5" filled={favCount > 0} />
            {favCount}
          </div>

          <button
            onClick={() => setDark(d => !d)}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors ${dark ? 'bg-zinc-800 text-amber-400 hover:bg-zinc-700' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
          >
            {dark ? <IconSun className="w-4 h-4" /> : <IconMoon className="w-4 h-4" />}
          </button>

          <button
            onClick={() => { logout(); setFavorites([]) }}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors ${dark ? 'bg-zinc-800 text-zinc-400 hover:text-red-400 hover:bg-zinc-700' : 'bg-slate-100 text-slate-500 hover:text-red-500 hover:bg-red-50'}`}
          >
            <IconLogout className="w-4 h-4" />
          </button>
        </div>
      </header>

      <main className="px-6 py-6">
        <CategoryFilter
          categories={categories}
          selected={category}
          onSelect={handleCategorySelect}
          dark={dark}
        />

        {loading && (
          <div className="flex justify-center items-center h-64">
            <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {error && (
          <div className="text-center py-12">
            <p className={`mb-4 text-sm ${dark ? 'text-red-400' : 'text-red-500'}`}>{error}</p>
            <button
              onClick={refetch}
              className="bg-indigo-600 text-white px-5 py-2 rounded-xl text-sm font-semibold hover:bg-indigo-500 transition-colors"
            >
              Reintentar
            </button>
          </div>
        )}

        {!loading && !error && (
          <>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {products.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isFavorite={favorites.includes(product.id)}
                  onToggleFavorite={toggleFavorite}
                  onSelect={setSelectedId}
                  dark={dark}
                />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-3 mt-10">
                <button
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className={`w-9 h-9 rounded-full flex items-center justify-center transition-all disabled:opacity-30 ${dark ? 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}`}
                >
                  <IconArrowLeft className="w-4 h-4" />
                </button>
                <span className={`text-sm font-medium ${dark ? 'text-zinc-400' : 'text-slate-500'}`}>
                  {page} / {totalPages}
                </span>
                <button
                  onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className={`w-9 h-9 rounded-full flex items-center justify-center transition-all disabled:opacity-30 ${dark ? 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}`}
                >
                  <IconArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  )
}

export default App