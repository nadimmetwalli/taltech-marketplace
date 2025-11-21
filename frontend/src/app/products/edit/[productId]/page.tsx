'use client'

import EditProductPage from '@/components/products/ProductEditPage'
import { useRouter, useParams } from 'next/navigation'

export default function EditProductView() {
  const router = useRouter()
  const params = useParams()
  const productId = params?.productId

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <button
          onClick={() => productId && router.push(`/products/${productId}`)}
          className="mb-6 w-full px-4 py-3 bg-gradient-to-r from-pink-500 to-pink-600 text-white hover:from-pink-600 hover:to-pink-700 rounded-xl font-medium transition text-center"
        >
          &larr; Back to Details
        </button>
        <EditProductPage />
      </div>
    </div>
  )
}