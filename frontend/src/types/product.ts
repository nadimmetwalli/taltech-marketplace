export interface Product {
    id: number
    name: string
    price: number
    description: string
    imageUrl?: string
}

export interface ProductCreationRequest {
    name: string
    price: number
    description: string
    category?: string;
    condition?: string;
    handover?: string;
    images?: string[];
    imageUrl?: string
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
