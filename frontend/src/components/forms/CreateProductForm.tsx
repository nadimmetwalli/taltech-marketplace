'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Input } from '@/components/ui/Input'
import Textarea  from '@/components/ui/Textarea'
import { Button } from '@/components/ui/Button'
import { apiService } from '@/lib/api'
import { useAuth } from '@/contexts/AuthContext'
import { ProductCreationRequest } from '@/types/product'

export default function CreateProductForm() {
  const router = useRouter()
  const { user } = useAuth()
  const [formData, setFormData] = useState<ProductCreationRequest>({
    name: '',
    description: '',
    price: 0
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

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
    setIsLoading(true)
    setError('')
    setSuccessMessage('')

    if (!user) {
      setError('You must be logged in to create a product.')
      setIsLoading(false)
      return
    }

    try {
      await apiService.createProduct({ ...formData, userId: user.id })
      setSuccessMessage('Product created successfully!')
      setFormData({ name: '', description: '', price: 0 })
      setTimeout(() => router.push('/products'), 2000)
    } catch {
      setError('Failed to create product. Please check the details.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-2xl shadow-xl p-8">
      {/* Logo + Title + Description */}
      <div className="flex flex-col items-center mb-6">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-pink-500 to-pink-600 rounded-full mb-4">
          <svg className="w-8 h-8 text-black" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"/>
          </svg>
        </div>

        <h1 className="text-2xl font-bold text-gray-900 text-center mb-2">
          Create Product
        </h1>
        <p className="text-sm text-gray-600 text-center">
          List your product to sell on TalTech Marketplace
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Product Name"
          disabled={isLoading}
        />
        <Textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Description"
          disabled={isLoading}
          className="h-24 w-full"
        />
        <Input
          name="price"
          type="text"
          value={formData.price === 0 ? '' : formData.price}
          onChange={handleChange}
          placeholder="Price (€)"
          inputMode="decimal"
          disabled={isLoading}
        />

        {error && <p className="text-red-500 text-sm">{error}</p>}
        {successMessage && <p className="text-green-500 text-sm">{successMessage}</p>}

        <Button type="submit" disabled={isLoading} className="w-full">
          {isLoading ? 'Creating...' : 'Create Product'}
        </Button>
      </form>

      <div className="mt-6 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} TalTech Marketplace. All rights reserved.
      </div>
    </div>
  )
}
