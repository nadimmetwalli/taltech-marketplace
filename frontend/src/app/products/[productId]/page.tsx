'use client'

import ProductDetailPage from '@/components/products/ProductDetailsPage'
import { useRouter } from 'next/navigation'

export default function ProductDetail() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex flex-col items-center justify-start p-4 pt-8 gap-4">
      <div className="w-full max-w-md flex justify-center">
        <button
          onClick={() => router.push('/products')}
          className="w-full max-w-md px-6 py-3 bg-gradient-to-r from-pink-500 to-pink-600 text-white hover:from-pink-600 hover:to-pink-700 rounded-xl font-medium transition text-center"
        >
          &larr; Back to Products
        </button>
      </div>
      <div className="w-full max-w-md">
        <ProductDetailPage />
      </div>
    </div>
  )
}
