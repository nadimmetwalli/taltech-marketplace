import CreateProductForm from '@/components/forms/CreateProductForm'

export default function CreateProductPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
            <div className="flex min-h-screen items-center justify-center p-4">
                <CreateProductForm />
            </div>
        </div>
    )
}
