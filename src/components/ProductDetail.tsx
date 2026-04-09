import { useState, useEffect, useMemo } from 'react'
import type { ProductDetail as ProductDetailType } from '../types'
import { IconX, IconStar, IconPackage, IconShield } from './Icons'

interface Props {
  id: number
  token: string
  onClose: () => void
  dark: boolean
}

export function ProductDetail({ id, token, onClose, dark }: Props) {
  const [product, setProduct] = useState<ProductDetailType | null>(null)
  const [loading, setLoading] = useState(true)
  const [activeImg, setActiveImg] = useState(0)

  useEffect(() => {
    setLoading(true)
    setActiveImg(0)
    fetch(`https://dummyjson.com/products/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    })
      .then(res => res.json())
      .then((data: ProductDetailType) => {
        setProduct(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [id])

  const formattedPrice = useMemo(() => {
    if (!product) return ''
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(product.price)
  }, [product])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className={`relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl transition-colors ${dark ? 'bg-zinc-900 border border-zinc-800' : 'bg-white'}`}>
        <button
          onClick={onClose}
          className={`absolute top-4 right-4 z-10 w-9 h-9 rounded-full flex items-center justify-center transition-colors ${dark ? 'bg-zinc-800 text-zinc-400 hover:text-white' : 'bg-slate-100 text-slate-500 hover:text-slate-800'}`}
        >
          <IconX className="w-4 h-4" />
        </button>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : product ? (
          <div>
            <div className="relative">
              <img
                src={product.images[activeImg] ?? product.thumbnail}
                alt={product.title}
                className="w-full h-72 object-cover rounded-t-3xl"
              />
              {product.stock === 0 && (
                <span className="absolute bottom-4 left-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                  Sin stock
                </span>
              )}
            </div>

            {product.images.length > 1 && (
              <div className="flex gap-2 px-6 pt-4 overflow-x-auto">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className={`flex-shrink-0 w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${activeImg === i ? 'border-indigo-500' : dark ? 'border-zinc-700' : 'border-slate-200'}`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            <div className="p-6">
              <div className="flex items-start justify-between gap-3 mb-3">
                <h2 className={`text-xl font-display font-bold leading-tight ${dark ? 'text-white' : 'text-slate-900'}`}>{product.title}</h2>
                <span className={`shrink-0 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full ${dark ? 'bg-indigo-500/20 text-indigo-400' : 'bg-indigo-50 text-indigo-600'}`}>
                  {product.category}
                </span>
              </div>

              <p className={`text-sm leading-relaxed mb-5 ${dark ? 'text-zinc-400' : 'text-slate-500'}`}>{product.description}</p>

              <div className="flex items-center gap-5 mb-5">
                <span className={`text-3xl font-display font-bold ${dark ? 'text-indigo-400' : 'text-indigo-600'}`}>{formattedPrice}</span>
                <span className={`flex items-center gap-1 text-sm font-medium ${dark ? 'text-zinc-300' : 'text-slate-600'}`}>
                  <IconStar className="w-4 h-4 text-amber-400" />
                  {product.rating}
                </span>
                {product.stock > 0 && (
                  <span className={`text-sm ${dark ? 'text-zinc-500' : 'text-slate-400'}`}>{product.stock} disponibles</span>
                )}
              </div>

              <div className={`rounded-2xl p-4 space-y-3 mb-6 ${dark ? 'bg-zinc-800' : 'bg-slate-50'}`}>
                <div className={`flex items-center gap-3 text-sm ${dark ? 'text-zinc-300' : 'text-slate-600'}`}>
                  <IconPackage className="w-4 h-4 text-indigo-500 shrink-0" />
                  {product.shippingInformation}
                </div>
                <div className={`flex items-center gap-3 text-sm ${dark ? 'text-zinc-300' : 'text-slate-600'}`}>
                  <IconShield className="w-4 h-4 text-indigo-500 shrink-0" />
                  {product.warrantyInformation}
                </div>
              </div>

              <button
                onClick={onClose}
                className={`w-full py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${dark ? 'bg-zinc-800 text-zinc-200 hover:bg-zinc-700' : 'bg-slate-900 text-white hover:bg-slate-700'}`}
              >
                ← Volver al catálogo
              </button>
            </div>
          </div>
        ) : (
          <p className="text-center text-red-500 p-8">No se pudo cargar el producto.</p>
        )}
      </div>
    </div>
  )
}