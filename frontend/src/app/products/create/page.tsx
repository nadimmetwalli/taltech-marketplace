'use client'

import { useRouter } from 'next/navigation'
import CreateProductForm from '@/components/forms/CreateProductForm'

export default function CreateProductPage() {
    const router = useRouter()

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
            <div className="w-full max-w-md flex flex-col items-center">
                {/* Back to Products Button */}
                <button
                    onClick={() => router.push('/products')}
                    className="mb-6 w-full px-4 py-4 bg-gradient-to-r from-pink-500 to-pink-600 text-white hover:from-pink-600 hover:to-pink-700 rounded-xl font-medium transition"
                >
                    &larr; Back to Products
                </button>

                {/* Form */}
                <CreateProductForm />
            </div>
        </div>
    )
}