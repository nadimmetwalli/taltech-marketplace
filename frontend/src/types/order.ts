export type OrderResponse = {
  id: number
  productId: number
  productName: string
  quantity: number
  lineTotal: number
  createdAt: string
}

export type OrderCreateRequest = {
  productId: number
  quantity: number
  customerName: string
}
