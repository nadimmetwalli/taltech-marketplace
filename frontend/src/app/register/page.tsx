import RegistrationForm from '@/components/forms/RegistrationForm'

export default function RegisterPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
            <div className="flex min-h-screen items-center justify-center p-4">
                <RegistrationForm />
            </div>
        </div>
    )
}