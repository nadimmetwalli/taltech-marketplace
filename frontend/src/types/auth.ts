export interface UserRegistrationRequest {
    firstName: string
    lastName: string
    email: string
    password: string
    confirmPassword?: string
}

export interface UserRegistrationResponse {
    id: number
    firstName: string
    lastName: string
    email: string
    createdAt: string
}

export interface ApiError {
    message: string
    status: number
}

export interface FormErrors {
    firstName?: string
    lastName?: string
    email?: string
    password?: string
    general?: string
}

export interface LoginRequest {
    email: string
    password: string
}

export interface LoginResponse {
    message: string
    user: {
        id: number
        firstName: string
        lastName: string
        email: string
    }
}