import { useState } from 'react'
import type { AuthResponse } from '../types'

const TOKEN_KEY = 'shopscope_token'

export function useAuth() {
  const [token, setToken] = useState<string | null>(
    () => localStorage.getItem(TOKEN_KEY)
  )

  const login = async (username: string, password: string): Promise<void> => {
    const response = await fetch('https://dummyjson.com/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    })

    if (!response.ok) {
      throw new Error('Credenciales incorrectas')
    }

    const data: AuthResponse = await response.json()
    localStorage.setItem(TOKEN_KEY, data.accessToken)
    setToken(data.accessToken)
  }

  const logout = (): void => {
    localStorage.removeItem(TOKEN_KEY)
    setToken(null)
  }

  return { token, login, logout }
}