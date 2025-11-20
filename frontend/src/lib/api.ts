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
  /** Register a new user */
  async registerUser(data: UserRegistrationRequest): Promise<UserRegistrationResponse> {
    return this.request<UserRegistrationResponse>('/users/register', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  /** Login user */
  async loginUser(data: LoginRequest): Promise<LoginResponse> {
    return this.request<LoginResponse>('/users/login', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  // ---------- Product APIs ----------
  /** Get all products */
  async getProducts(): Promise<Product[]> {
    return this.request<Product[]>('/products', { method: 'GET', headers: { Accept: 'application/json' } })
  }

  /** Get a single product by ID */
  async getProductById(id: number): Promise<ProductCreationResponse> {
    return this.request<ProductCreationResponse>(`/products/${id}`, { method: 'GET', headers: { Accept: 'application/json' } })
  }

  /** Create a new product */
  async createProduct(data: ProductCreationRequest): Promise<ProductCreationResponse> {
    return this.request<ProductCreationResponse>('/products', { method: 'POST', body: JSON.stringify(data) })
  }

  /** Update an existing product */
  async updateProduct(id: number, data: ProductCreationRequest): Promise<ProductCreationResponse> {
    return this.request<ProductCreationResponse>(`/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    })
  }

  /** Delete a product by ID */
  async deleteProduct(id: number): Promise<void> {
    const res = await fetch(`${API_BASE_URL}/products/${id}`, { method: 'DELETE' })
    if (!res.ok && res.status !== 204) throw new Error('Delete failed')
  }

  // ---------- Order APIs ----------
  /** Get all orders */
  async getOrders() {
    const r = await fetch(`${API_BASE_URL}/orders`, { cache: 'no-store' })
    if (!r.ok) throw new Error('Failed to fetch orders')
    return r.json()
  }

  /** Create a quick order for a product */
  async createQuickOrder(productId: number) {
    const res = await fetch(`${API_BASE_URL}/products/${productId}/orders`, { method: 'POST' })
    if (!res.ok) {
      const text = await res.text()
      throw new Error(`Order failed: ${res.status} ${text}`)
    }
    return res.json()
  }

  /** Create a standard order */
  async createOrder(body: { productId: number; quantity: number; customerName: string }) {
    const r = await fetch(`${API_BASE_URL}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    if (!r.ok) throw new Error(await r.text())
    return r.json()
  }

  /** Delete an order by ID */
  async deleteOrder(id: number) {
    const r = await fetch(`${API_BASE_URL}/orders/${id}`, { method: 'DELETE' })
    if (!r.ok && r.status !== 204) throw new Error('Delete failed')
  }
}

export const apiService = new ApiService()
