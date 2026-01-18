export interface User {
    id: number;
    firstName?: string;
    storeName?: string;
}

export interface Product {
    id: number
    name: string
    price: number
    description: string
    imageUrl?: string
    category?: string;
    condition?: string;
    handoverOption?: string;
    createdAt?: string;
    user?: User;
}

export interface ProductCreationRequest {
    name: string
    price: number
    description: string
    category?: string;
    condition?: string;
    handoverOption?: string;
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
