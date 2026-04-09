import { useState, useEffect } from 'react'
import type { Product, ProductsResponse } from '../types'

export function useProducts(
  token: string,
  category: string | undefined,
  page: number,
  logout: () => void
) {
  const [products, setProducts] = useState<Product[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const LIMIT = 12

  const fetchProducts = async () => {
    setLoading(true)
    setError(null)

    const skip = (page - 1) * LIMIT
    const url = category
      ? `https://dummyjson.com/products/category/${category}?limit=${LIMIT}&skip=${skip}`
      : `https://dummyjson.com/products?limit=${LIMIT}&skip=${skip}`

    try {
      const response = await fetch(url, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      })

      if (response.status === 401) {
        logout()
        return
      }

      if (!response.ok) {
        throw new Error('Error al cargar los productos')
      }

      const data: ProductsResponse = await response.json()
      setProducts(data.products)
      setTotal(data.total)
    } catch {
      setError('No se pudieron cargar los productos.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [category, page])

  return { products, total, loading, error, refetch: fetchProducts, LIMIT }
}