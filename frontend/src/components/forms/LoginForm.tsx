'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import {Input} from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { apiService } from '@/lib/api'
import { LoginRequest, FormErrors } from '@/types/auth'
import Link from 'next/link'

export default function LoginForm() {
    const router = useRouter()
    const [formData, setFormData] = useState<LoginRequest>({
        email: '',
        password: ''
    })
    const [errors, setErrors] = useState<FormErrors>({})
    const [isLoading, setIsLoading] = useState(false)
    const [successMessage, setSuccessMessage] = useState<string>('')

    const validateForm = (): boolean => {
        const newErrors: FormErrors = {}

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required'
        } else if (!formData.email.endsWith('@taltech.ee')) {
            newErrors.email = 'Email must be from @taltech.ee domain'
        }

        if (!formData.password.trim()) {
            newErrors.password = 'Password is required'
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
        
        // Clear error when user starts typing
        if (errors[name as keyof FormErrors]) {
            setErrors(prev => ({ ...prev, [name]: undefined }))
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        
        if (!validateForm()) return

        setIsLoading(true)
        setErrors({})
        setSuccessMessage('')

        try {
            const response = await apiService.loginUser(formData)
            
            setSuccessMessage(`Welcome back, ${response.user.firstName}!`)
            
            // Clear form
            setFormData({ email: '', password: '' })
            
            // Navigate to dashboard after 1 second
            setTimeout(() => {
                router.push('/dashboard')
            }, 1000)
            
        } catch (error) {
            console.error('Login failed', error)
            setErrors({ general: 'Login failed. Please check your credentials and try again.' })
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <>
            {/* Header */}
            <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-pink-500 to-pink-600 rounded-full mb-4">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"/>
                    </svg>
                </div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">TalTech Marketplace</h1>
                <p className="text-gray-600 text-sm">Connect with fellow students and staff at TalTech University</p>
            </div>

            {/* Tab buttons */}
            <div className="flex mb-6 bg-gray-100 rounded-lg p-1">
                <Link 
                    href="/login"
                    className="flex-1 py-2 px-4 text-sm font-medium text-white bg-gradient-to-r from-pink-500 to-pink-600 rounded-md text-center"
                >
                    Sign In
                </Link>
                <Link 
                    href="/register"
                    className="flex-1 py-2 px-4 text-sm font-medium text-gray-500 rounded-md hover:bg-gray-200 text-center"
                >
                    Sign Up
                </Link>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <Input
                        name="email"
                        label="Email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your.name@taltech.ee"
                        error={errors.email}
                        disabled={isLoading}
                    />
                </div>
                <div>
                    <Input
                        name="password"
                        label="Password"
                        type="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Enter your password"
                        error={errors.password}
                        disabled={isLoading}
                    />
                </div>
                {errors.general && <div className="text-red-500 text-sm">{errors.general}</div>}
                {successMessage && <div className="text-green-500 text-sm">{successMessage}</div>}
                <div>
                    <Button type="submit" disabled={isLoading}>
                        {isLoading ? 'Logging in...' : 'Login'}
                    </Button>
                </div>
            </form>

            {/* Footer */}
            <div className="text-center mt-6">
                <p className="text-xs text-gray-500">Use your official TalTech email address</p>
                <p className="text-xs text-gray-400 mt-2">© 2025 TalTech Marketplace. All rights reserved.</p>
            </div>
        </>
    )
}