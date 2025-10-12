'use client'

import { useEffect, useState } from 'react'
import { apiService } from '@/lib/api'
import { Product } from '@/types/product'
import { PinkHover } from "@/components/ui/PinkHover"

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    apiService
      .getProducts()
      .then(setProducts)
      .catch(() => setError('Failed to load products.'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="p-4">Loading products...</p>
  if (error) return <p className="p-4 text-red-500">{error}</p>

    return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 p-6">
        {products.map(p => (
        <PinkHover key={p.id}>
            <div className="border rounded-2xl shadow-md p-4 bg-white transition">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">{p.name}</h2>
            <p className="text-gray-700 mb-1">€{p.price.toFixed(2)}</p>
            <p className="text-gray-600 text-sm">{p.description}</p>
            </div>
        </PinkHover>
        ))}
    </div>
    )
}