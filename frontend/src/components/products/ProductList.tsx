'use client'

import { useEffect, useState } from 'react'
import { apiService } from '@/lib/api'
import { Product } from '@/types/product'
import { PinkHover } from "@/components/ui/Pinkhover"

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [busyId, setBusyId] = useState<number | null>(null)
  const [msg, setMsg] = useState<string>('')

  useEffect(() => {
    apiService.getProducts()
      .then(setProducts)
      .catch(() => setError('Failed to load products.'))
      .finally(() => setLoading(false))
  }, [])

  async function handleOrder(productId: number) {
    try {
      setBusyId(productId)
      setMsg('')
      await apiService.createQuickOrder(productId)
      setMsg('Order created ✔')
    } catch {
      setMsg('Order failed ✖')
    } finally {
      setBusyId(null)
    }
  }

  if (loading) return <p className="p-4 text-center">Loading products...</p>
  if (error) return <p className="p-4 text-red-500 text-center">{error}</p>

  return (
    <div className="p-4">
      {msg && <p className="mb-4 text-sm text-gray-600 text-center">{msg}</p>}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map(p => (
          <PinkHover key={p.id}>
            <div className="border rounded-2xl shadow-md p-4 bg-white transition">
              <h2 className="text-lg font-semibold text-gray-900 mb-2">{p.name}</h2>
              <p className="text-gray-700 mb-1">€{p.price.toFixed(2)}</p>
              <p className="text-gray-600 text-sm mb-4">{p.description}</p>

              <button
                onClick={() => handleOrder(p.id)}
                disabled={busyId === p.id}
                className="w-full rounded-xl px-4 py-2 font-medium bg-gradient-to-r from-pink-500 to-pink-600 text-white disabled:opacity-60 cursor-pointer hover:from-pink-600 hover:to-pink-700 transition"
              >
                {busyId === p.id ? 'Ordering…' : 'Order'}
              </button>
            </div>
          </PinkHover>
        ))}
      </div>
    </div>
  )
}
