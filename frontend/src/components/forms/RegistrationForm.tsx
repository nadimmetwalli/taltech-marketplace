'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import {Input} from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { apiService } from '@/lib/api'
import { UserRegistrationRequest, FormErrors } from '@/types/auth'
import Link from 'next/link'

export default function RegistrationForm() {
    const router = useRouter()
    const [formData, setFormData] = useState<UserRegistrationRequest>({
        firstName: '',
        lastName: '',
        email: '',
        password: ''
    })

    const [errors, setErrors] = useState<FormErrors>({})
    const [isLoading, setIsLoading] = useState(false)
    const [successMessage, setSuccessMessage] = useState<string>('')

    const validateForm = (): boolean => {
        const newErrors: FormErrors = {}

        if (!formData.firstName.trim()) {
            newErrors.firstName = 'First name is required'
        }

        if (!formData.lastName.trim()) {
            newErrors.lastName = 'Last name is required'
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required'
        } else if (!formData.email.endsWith('@taltech.ee')) {
            newErrors.email = 'Email must be from @taltech.ee domain'
        }

        if (!formData.password.trim()) {
            newErrors.password = 'Password is required'
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters'
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const {name, value} = e.target
        setFormData(prev => ({...prev, [name]: value}))

        //Clear the error when the user starts typing
        if (errors[name as keyof FormErrors]) {
            setErrors(prev => ({...prev, [name]: undefined}))
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!validateForm()) return

        setIsLoading(true)
        setErrors({})
        setSuccessMessage('')

        try {
            const response = await apiService.registerUser(formData)
            setSuccessMessage(`Welcome, ${response.firstName}! Registration successful!`)

            //Reset form
            setFormData({firstName: '', lastName: '', email: '', password: ''})

            //Navigate to login to after 2 seconds
            setTimeout(() => {
                router.push('/login?registered=true')
            }, 2000)
        } catch (error) {
            console.error('Registration failed', error)
            setErrors({general: 'Registration failed. Please check your details and try again.'})
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="w-full max-w-md mx-auto bg-white rounded-2xl shadow-xl p-8">
            {/* Header */}
            <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-pink-500 to-pink-600 rounded-full mb-4">
                    <svg className="w-8 h-8 text-black" fill="currentColor" viewBox="0 0 20 20">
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
                    className="flex-1 py-2 px-4 text-sm font-medium text-gray-500 rounded-md hover:bg-gray-200 text-center"
                >
                    Sign In
                </Link>
                <Link 
                    href="/register"
                    className="flex-1 py-2 px-4 text-sm font-medium text-white bg-gradient-to-r from-pink-500 to-pink-600 rounded-md text-center"
                >
                    Sign Up
                </Link>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-2 gap-4 mb-4">
                    <Input
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        placeholder="First Name"
                        error={errors.firstName}
                        disabled={isLoading}
                    />
                    <Input
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        placeholder="Last Name"
                        error={errors.lastName}
                        disabled={isLoading}
                    />
                </div>
                <div className="mb-4">
                    <Input
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your.name@taltech.ee"
                        error={errors.email}
                        disabled={isLoading}
                    />
                </div>
                <div className="mb-4">
                    <Input
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Password"
                        type="password"
                        error={errors.password}
                        disabled={isLoading}
                    />
                </div>
                {errors.general && (
                    <div className="mb-4 text-red-500 text-sm">
                        {errors.general}
                    </div>
                )}
                {successMessage && (
                    <div className="mb-4 text-green-500 text-sm">
                        {successMessage}
                    </div>
                )}
                <Button type="submit" disabled={isLoading} className="w-full">
                    {isLoading ? 'Registering...' : 'Register'}
                </Button>
            </form>
            <p className="text-xs text-gray-500 mt-1">Use your official TalTech email address</p>
            {/* Footer */}
            <div className="mt-6 text-center text-gray-500 text-sm">
                &copy; {new Date().getFullYear()} TalTech Marketplace. All rights reserved.
            </div>
        </div>
    )
}