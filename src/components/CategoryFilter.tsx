import type { Category } from '../types'

interface Props {
  categories: Category[]
  selected: string | undefined
  onSelect: (slug: string | undefined) => void
  dark: boolean
}

export function CategoryFilter({ categories, selected, onSelect, dark }: Props) {
  return (
    <div className="flex flex-wrap gap-2 mb-6">
      <button
        onClick={() => onSelect(undefined)}
        className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
          selected === undefined
            ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/30'
            : dark
              ? 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-white border border-zinc-700'
              : 'bg-white text-slate-500 hover:bg-slate-100 border border-slate-200'
        }`}
      >
        Todos
      </button>
      {categories.map(cat => (
        <button
          key={cat.slug}
          onClick={() => onSelect(cat.slug)}
          className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
            selected === cat.slug
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/30'
              : dark
                ? 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-white border border-zinc-700'
                : 'bg-white text-slate-500 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          {cat.name}
        </button>
      ))}
    </div>
  )
}