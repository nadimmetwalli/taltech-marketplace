import {
  LoginRequest,
  LoginResponse,
  UserRegistrationRequest,
  UserRegistrationResponse,
} from '@/types/auth'

import {
  Product,
  ProductCreationRequest,
  ProductCreationResponse,
} from '@/types/product'

export interface Category {
  id: number;
  name: string;
  icon?: string;
}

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

  // ---------- User Authentication APIs ----------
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

  // ---------- Product APIs ----------
  async getProducts(): Promise<Product[]> {
    return this.request<Product[]>('/products', { 
      method: 'GET', 
      headers: { Accept: 'application/json' } 
    })
  }

  async getProductById(id: number): Promise<ProductCreationResponse> {
    return this.request<ProductCreationResponse>(`/products/${id}`, { 
      method: 'GET', 
      headers: { Accept: 'application/json' } 
    })
  }

  /** NEW: Get products belonging to a specific user for My Store */
  async getMyProducts(userId: number): Promise<Product[]> {
    return this.request<Product[]>(`/products/user/${userId}`, { 
      method: 'GET' 
    })
  }

  /** UPDATED: Now requires userId to link the product to the owner */
  async createProduct(data: ProductCreationRequest & { userId: number }): Promise<ProductCreationResponse> {
    return this.request<ProductCreationResponse>('/products', { 
      method: 'POST', 
      body: JSON.stringify(data) 
    })
  }

  async updateProduct(id: number, data: ProductCreationRequest): Promise<ProductCreationResponse> {
    return this.request<ProductCreationResponse>(`/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    })
  }

  async deleteProduct(id: number): Promise<void> {
    const res = await fetch(`${API_BASE_URL}/products/${id}`, { method: 'DELETE' })
    if (!res.ok && res.status !== 204) throw new Error('Delete failed')
  }

  // ---------- Order APIs ----------
  async getOrders() {
    const r = await fetch(`${API_BASE_URL}/orders`, { cache: 'no-store' })
    if (!r.ok) throw new Error('Failed to fetch orders')
    return r.json()
  }

  async createQuickOrder(productId: number) {
    const res = await fetch(`${API_BASE_URL}/products/${productId}/orders`, { method: 'POST' })
    if (!res.ok) throw new Error(`Order failed: ${res.status}`)
    return res.json()
  }

  async getEnabledCategories(): Promise<Category[]> {
    return this.request<Category[]>('/categories', {
      method: 'GET'
    });
  }
}

export const apiService = new ApiService()