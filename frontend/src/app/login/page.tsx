import LoginForm from '@/components/forms/LoginForm'

export default function LoginPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
            <div className="flex min-h-screen items-center justify-center p-4">
                <div className="w-full max-w-md mx-auto bg-white rounded-2xl shadow-xl p-8">
                    <LoginForm />
                </div>
            </div>
        </div>
    )
}
