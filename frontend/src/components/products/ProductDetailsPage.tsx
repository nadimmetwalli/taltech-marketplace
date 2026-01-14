'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { apiService } from '@/lib/api'
import { ProductCreationResponse } from '@/types/product'
import { Button } from '@/components/ui/Button'

export default function ProductDetail() {
  const router = useRouter()
  const params = useParams()
  const productId = params?.productId

  const [product, setProduct] = useState<ProductCreationResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (!productId) return

    apiService.getProductById(Number(productId))
      .then(setProduct)
      .catch(() => setError('Failed to load product.'))
      .finally(() => setLoading(false))
  }, [productId])

  const handleDelete = async () => {
    if (!productId) return
    try {
      await apiService.deleteProduct(Number(productId))
      router.push('/products')
    } catch {
      setMsg('Failed to delete product.')
    }
  }

  const handleOrder = async () => {
    if (!productId) return
    try {
      setBusy(true)
      setMsg('')
      await apiService.createQuickOrder(Number(productId))
      setMsg('Order created ✔')
    } catch {
      setMsg('Order failed ✖')
    } finally {
      setBusy(false)
    }
  }

  if (loading) return <p className="p-4 text-center">Loading product...</p>
  if (error) return <p className="p-4 text-red-500 text-center">{error}</p>
  if (!product) return <p className="p-4 text-center">Product not found.</p>

  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-2xl shadow-xl p-8">
      <div className="flex flex-col items-center mb-6">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-pink-500 to-pink-600 rounded-full mb-4">
          <svg className="w-8 h-8 text-black" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"/>
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 text-center">{product.name}</h1>
      </div>

      <p className="text-gray-700 mb-2">€{product.price.toFixed(2)}</p>
      <p className="text-gray-600 mb-4">{product.description}</p>
      <p className="text-gray-500 text-sm mb-6">
        Created at: {new Date(product.createdAt).toLocaleString()}
      </p>


      <div className="flex flex-col gap-4">
        <Button
          onClick={handleOrder}
          disabled={busy}
          className="w-full bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700"
        >
          {busy ? 'Ordering…' : 'Order'}
        </Button>

        <div className="flex gap-4">
          <Button
            onClick={() => router.push(`/products/edit/${product.id}`)}
            className="flex-1"
          >
            Edit
          </Button>
          <Button
            onClick={handleDelete}
            className="flex-1 bg-red-500 hover:bg-red-600"
          >
            Delete
          </Button>
        </div>
      </div>

      {msg && <p className="mt-4 text-sm text-gray-600 text-center">{msg}</p>}
    </div>
  )
}