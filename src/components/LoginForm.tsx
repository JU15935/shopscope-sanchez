import { useState } from 'react'
import { IconShoppingBag } from './Icons'

interface Props {
  onLogin: (username: string, password: string) => Promise<void>
  dark: boolean
}

export function LoginForm({ onLogin, dark }: Props) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async () => {
    setError(null)
    setLoading(true)
    try {
      await onLogin(username, password)
    } catch {
      setError('Credenciales incorrectas. Inténtalo de nuevo.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={`min-h-screen flex items-center justify-center px-4 transition-colors duration-300 ${dark ? 'bg-zinc-950' : 'bg-slate-50'}`}>
      <div className={`w-full max-w-sm rounded-3xl shadow-2xl p-8 transition-colors duration-300 ${dark ? 'bg-zinc-900 border border-zinc-800' : 'bg-white border border-slate-100'}`}>
        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-indigo-500/30">
            <IconShoppingBag className="w-7 h-7 text-white" />
          </div>
          <h1 className={`text-2xl font-display font-bold tracking-tight ${dark ? 'text-white' : 'text-slate-900'}`}>ShopScope</h1>
          <p className={`text-sm mt-1 ${dark ? 'text-zinc-400' : 'text-slate-500'}`}>Ingresa para explorar el catálogo</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className={`block text-xs font-semibold uppercase tracking-widest mb-2 ${dark ? 'text-zinc-400' : 'text-slate-500'}`}>Usuario</label>
            <input
              type="text"
              value={username}
              onChange={e => setUsername(e.target.value)}
              className={`w-full rounded-xl px-4 py-3 text-sm outline-none transition-all border ${dark ? 'bg-zinc-800 border-zinc-700 text-white placeholder-zinc-500 focus:border-indigo-500' : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:border-indigo-400'}`}
              placeholder="emilys"
            />
          </div>

          <div>
            <label className={`block text-xs font-semibold uppercase tracking-widest mb-2 ${dark ? 'text-zinc-400' : 'text-slate-500'}`}>Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className={`w-full rounded-xl px-4 py-3 text-sm outline-none transition-all border ${dark ? 'bg-zinc-800 border-zinc-700 text-white placeholder-zinc-500 focus:border-indigo-500' : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:border-indigo-400'}`}
              placeholder="••••••••"
            />
          </div>

          {error && (
            <p className="text-red-400 text-xs font-medium bg-red-500/10 px-3 py-2 rounded-lg">{error}</p>
          )}

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition-all duration-200 shadow-lg shadow-indigo-500/20 mt-2"
          >
            {loading ? 'Ingresando...' : 'Iniciar sesión'}
          </button>
        </div>
      </div>
    </div>
  )
}