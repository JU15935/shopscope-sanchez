import { useState, useEffect } from 'react'
import type { Category } from '../types'

export function useCategories(token: string) {
  const [categories, setCategories] = useState<Category[]>([])

  useEffect(() => {
    fetch('https://dummyjson.com/products/categories', {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    })
      .then(res => res.json())
      .then((data: Category[]) => setCategories(data))
      .catch(() => {})
  }, [])

  return { categories }
}