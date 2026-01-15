'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
<<<<<<< HEAD
import { Input } from '@/components/ui/Input'
import Textarea from '@/components/ui/Textarea'
import { Button } from '@/components/ui/Button'
=======
import {Input} from '@/components/ui/Input'
import Textarea from '@/components/ui/Textarea'
import {Button} from '@/components/ui/Button'
>>>>>>> signup-signin-logic
import { apiService } from '@/lib/api'
import { ProductCreationRequest, ProductCreationResponse } from '@/types/product'

export default function EditProductPage() {
  const router = useRouter()
  const params = useParams()
  const productId = params?.productId

  const [formData, setFormData] = useState<ProductCreationRequest>({
    name: '',
    description: '',
    price: 0,
  })
  const [loading, setLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  useEffect(() => {
    if (!productId) return

    apiService.getProductById(Number(productId))
      .then((product: ProductCreationResponse) => {
        setFormData({
          name: product.name,
          description: product.description,
          price: product.price,
        })
      })
      .catch(() => setError('Failed to load product data.'))
      .finally(() => setLoading(false))
  }, [productId])

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === 'price' ? parseFloat(value) || 0 : value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!productId) return

    setIsSaving(true)
    setError('')
    setSuccessMessage('')

    try {
      await apiService.updateProduct(Number(productId), formData)
      setSuccessMessage('Product updated successfully!')
      setTimeout(() => router.push(`/products/${productId}`), 1500)
    } catch {
      setError('Failed to update product.')
    } finally {
      setIsSaving(false)
    }
  }

  if (loading) return <p className="p-4 text-center">Loading product...</p>
  if (error) return <p className="p-4 text-red-500 text-center">{error}</p>

  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-2xl shadow-xl p-8">
      <div className="flex flex-col items-center mb-6">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-pink-500 to-pink-600 rounded-full mb-4">
          <svg className="w-8 h-8 text-black" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"/>
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 text-center mb-2">Edit Product</h1>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Product Name"
          disabled={isSaving}
        />
        <Textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Description"
          disabled={isSaving}
          className="h-24 w-full"
        />
        <Input
          name="price"
          type="text"
          value={formData.price === 0 ? '' : formData.price}
          onChange={handleChange}
          placeholder="Price (€)"
          inputMode="decimal"
          disabled={isSaving}
        />

        {error && <p className="text-red-500 text-sm">{error}</p>}
        {successMessage && <p className="text-green-500 text-sm">{successMessage}</p>}

        <Button type="submit" disabled={isSaving} className="w-full">
          {isSaving ? 'Updating...' : 'Update Product'}
        </Button>
      </form>
    </div>
  )
}