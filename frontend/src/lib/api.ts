import { LoginRequest, LoginResponse, UserRegistrationRequest, UserRegistrationResponse } from '@/types/auth'

const API_BASE_URL = 'http://localhost:8081/api'

class ApiService {
    private async request<T>(
        endpoint: string,
        options: RequestInit = {}
    ): Promise<T> {
        const url = `${API_BASE_URL}${endpoint}`

        const config: RequestInit = {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers,
            },
            ...options,
        }

        const response = await fetch(url, config)

        if (!response.ok) {
            throw new Error(`API Error: ${response.status}`)
        }

        return response.json()
    }

    async registerUser(data: UserRegistrationRequest): Promise<UserRegistrationResponse> {
        return this.request<UserRegistrationResponse>('/users/register', {
            method: 'POST',
            body: JSON.stringify(data),
        })
    }

    async loginUser(data: LoginRequest): Promise<LoginResponse> {
        return this.request<LoginResponse>('/users/login', {
            method: 'POST',
            body: JSON.stringify(data),
        })
    }
}

export const apiService = new ApiService()