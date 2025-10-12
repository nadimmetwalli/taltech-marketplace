export interface Product {
    id: number
    name: string
    price: number
    description: string
}

export interface ProductCreationRequest {
    name: string
    price: number
    description: string
}

export interface ProductCreationResponse {
    id: number
    name: string
    price: number
    description: string
    createdAt: string
}

export interface ApiError {
    message: string
    status: number
}
