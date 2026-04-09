import type { Product } from '../types'
import { IconHeart, IconStar } from './Icons'

interface Props {
  product: Product
  isFavorite: boolean
  onToggleFavorite: (id: number) => void
  onSelect: (id: number) => void
  dark: boolean
}

export function ProductCard({ product, isFavorite, onToggleFavorite, onSelect, dark }: Props) {
  return (
    <div className={`rounded-2xl overflow-hidden flex flex-col group transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${dark ? 'bg-zinc-900 border border-zinc-800 hover:border-zinc-700' : 'bg-white border border-slate-100 hover:shadow-slate-200/80'}`}>
      <div className="relative overflow-hidden">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-48 object-cover cursor-pointer transition-transform duration-500 group-hover:scale-105"
          onClick={() => onSelect(product.id)}
        />
        <button
          onClick={() => onToggleFavorite(product.id)}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 shadow-md ${isFavorite ? 'bg-rose-500 text-white' : dark ? 'bg-zinc-800/80 text-zinc-400 hover:text-rose-400' : 'bg-white/80 text-slate-400 hover:text-rose-500'}`}
        >
          <IconHeart className="w-4 h-4" filled={isFavorite} />
        </button>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <h2
          className={`text-sm font-semibold mb-1 cursor-pointer line-clamp-2 leading-snug transition-colors ${dark ? 'text-zinc-100 hover:text-indigo-400' : 'text-slate-800 hover:text-indigo-600'}`}
          onClick={() => onSelect(product.id)}
        >
          {product.title}
        </h2>
        <div className="flex items-center justify-between mt-auto pt-3">
          <span className={`text-base font-bold font-display ${dark ? 'text-indigo-400' : 'text-indigo-600'}`}>
            ${product.price.toFixed(2)}
          </span>
          <span className={`flex items-center gap-1 text-xs font-medium ${dark ? 'text-zinc-400' : 'text-slate-500'}`}>
            <IconStar className="w-3 h-3 text-amber-400" />
            {product.rating}
          </span>
        </div>
      </div>
    </div>
  )
}