'use client'

import { useEffect, useMemo, useState } from 'react'
import type { ProductCreationResponse } from '@/types/product'
import { useSearchParams, useRouter } from 'next/navigation'
import { apiService } from '@/lib/api'

// Ensure this page is rendered dynamically (useSearchParams is client-only and requires CSR bailout handling)
export const dynamic = 'force-dynamic'

export default function OrderConfirmPage() {
  const search = useSearchParams()
  const router = useRouter()
  const productId = Number(search.get('productId') ?? 0)
  const initialQty = Number(search.get('quantity') ?? 1)
  const orderId = search.get('orderId')

  const [product, setProduct] = useState<ProductCreationResponse | null>(null)
  const [qty, setQty] = useState<number>(initialQty)
  const [size, setSize] = useState<string>('Default')
  // shipping carriers: 'dpd' = DPD SmartPOST, 'omniva' = Omniva
  const [shipping, setShipping] = useState<'dpd' | 'smartpost' | 'omniva'>('dpd')
  const [payment, setPayment] = useState<'card' | 'paypal' | 'invoice'>('card')
  const [loading, setLoading] = useState(false)
  const [msg, setMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null)

  useEffect(() => {
    if (!productId) return
    let mounted = true
    apiService.getProductById(productId).then(p => {
      if (!mounted) return
      setProduct(p)
      // if product description contains size hints we could parse, otherwise default
    }).catch((e) => {
      setMsg({ type: 'err', text: e instanceof Error ? e.message : 'Failed to load product' })
    })
    return () => { mounted = false }
  }, [productId])

  const unitPrice = useMemo(() => {
    if (!product) return 0
    // prefer product.price, fallback to 0 if missing
    return Number(product.price ?? 0)
  }, [product])

  const subtotal = useMemo(() => unitPrice * qty, [unitPrice, qty])
  const shippingCost: number = shipping === 'dpd' ? 1.99 : 2.99
  const total = useMemo(() => subtotal + shippingCost, [subtotal, shippingCost])

  function inc(n = 1) { setQty(q => Math.max(1, q + n)) }

  async function confirmOrder() {
    if (!productId) return
    setLoading(true); setMsg(null)
    try {
      await apiService.createOrder({ productId, quantity: qty, customerName: 'web' })
      setMsg({ type: 'ok', text: `Order placed: ${product?.name ?? ''} x${qty}.` })
      setTimeout(() => router.push('/orders'), 1000)
    } catch (e) {
      const message = e instanceof Error ? e.message : 'Order failed'
      setMsg({ type: 'err', text: message })
    } finally { setLoading(false) }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-b from-white to-rose-50">
      <div className="w-full min-h-screen mx-auto py-12">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-900">Confirm your order</h2>
          <p className="text-sm text-gray-500 mt-1">Review details and choose shipping & payment</p>

          {msg && (
            <div className={`mt-4 rounded-md px-4 py-3 text-sm ${msg.type==='ok' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-rose-50 text-rose-700 border border-rose-200'}`}>
              {msg.text}
            </div>
          )}

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 rounded-lg bg-rose-50 grid place-items-center text-rose-600 font-semibold">
                  {product ? (product.name || '').charAt(0).toUpperCase() : '…'}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-medium text-gray-900 truncate">{product?.name ?? 'Loading…'}</div>
                  <div className="text-xs text-gray-400 mt-1">{product?.description ?? ''}</div>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-3">
                <button onClick={() => inc(-1)} className="h-8 w-8 rounded-md border bg-white grid place-items-center">-</button>
                <div className="w-14 text-center">{qty}</div>
                <button onClick={() => inc(1)} className="h-8 w-8 rounded-md border bg-white grid place-items-center">+</button>

                <div className="ml-4">
                  <label className="text-xs text-gray-500">Size (optional)</label>
                  <select value={size} onChange={(e) => setSize(e.target.value)} className="ml-2 rounded-md border px-2 py-1 text-sm">
                    <option>Default</option>
                    <option>S</option>
                    <option>M</option>
                    <option>L</option>
                    <option>XL</option>
                  </select>
                </div>
              </div>

              <div className="mt-6">
                <div className="text-sm font-medium text-gray-700">Shipping carrier</div>
                  <div className="mt-2 flex gap-3">
                    <label className={`flex items-center gap-2 p-2 rounded-md border ${shipping==='dpd' ? 'border-rose-300 bg-rose-50' : 'border-gray-200'}`}>
                      <input type="radio" name="shipping" checked={shipping==='dpd'} onChange={() => setShipping('dpd')} />
                      <div>
                        <div className="text-sm font-semibold">DPD</div>
                      </div>
                    </label>

                    <label className={`flex items-center gap-2 p-2 rounded-md border ${shipping==='omniva' ? 'border-rose-300 bg-rose-50' : 'border-gray-200'}`}>
                      <input type="radio" name="shipping" checked={shipping==='omniva'} onChange={() => setShipping('omniva')} />
                      <div>
                        <div className="text-sm font-semibold">Omniva</div>
                      </div>
                    </label>
                    <label className={`flex items-center gap-2 p-2 rounded-md border ${shipping==='smartpost' ? 'border-rose-300 bg-rose-50' : 'border-gray-200'}`}>
                      <input type="radio" name="shipping" checked={shipping==='smartpost'} onChange={() => setShipping('smartpost')} />
                      <div>
                        <div className="text-sm font-semibold">Smartpost</div>
                      </div>
                    </label>
                  </div>
              </div>

              <div className="mt-6">
                <div className="text-sm font-medium text-gray-700">Payment</div>
                <div className="mt-2 flex gap-3">
                  <label className={`flex items-center gap-2 p-2 rounded-md border ${payment==='card' ? 'border-rose-300 bg-rose-50' : 'border-gray-200'}`}>
                    <input type="radio" name="payment" checked={payment==='card'} onChange={() => setPayment('card')} />
                    <div>
                      <div className="text-sm font-semibold">Card</div>
                      <div className="text-xs text-gray-400">Pay with credit or debit card</div>
                    </div>
                  </label>

                  <label className={`flex items-center gap-2 p-2 rounded-md border ${payment==='paypal' ? 'border-rose-300 bg-rose-50' : 'border-gray-200'}`}>
                    <input type="radio" name="payment" checked={payment==='paypal'} onChange={() => setPayment('paypal')} />
                    <div>
                      <div className="text-sm font-semibold">PayPal</div>
                      <div className="text-xs text-gray-400">Secure PayPal checkout</div>
                    </div>
                  </label>

                  <label className={`flex items-center gap-2 p-2 rounded-md border ${payment==='invoice' ? 'border-rose-300 bg-rose-50' : 'border-gray-200'}`}>
                    <input type="radio" name="payment" checked={payment==='invoice'} onChange={() => setPayment('invoice')} />
                    <div>
                      <div className="text-sm font-semibold">Invoice</div>
                      <div className="text-xs text-gray-400">Pay later (business only)</div>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            <div className="md:col-span-1 bg-gray-50 p-4 rounded-lg">
              <div className="text-sm text-gray-500">Order summary</div>
              <div className="mt-3 flex items-center justify-between">
                <div className="text-sm text-gray-600">Subtotal</div>
                <div className="text-sm font-semibold">€{subtotal.toFixed(2)}</div>
              </div>
              <div className="mt-2 flex items-center justify-between">
                <div className="text-sm text-gray-600">Shipping</div>
                <div className="text-sm font-semibold">{shippingCost === 0 ? 'Free' : `€${shippingCost.toFixed(2)}`}</div>
              </div>

              <div className="mt-4 border-t pt-4 flex items-center justify-between">
                <div className="text-sm text-gray-600">Total</div>
                <div className="text-lg font-semibold">€{total.toFixed(2)}</div>
              </div>

              <div className="mt-4 flex flex-col gap-2">
                <button onClick={confirmOrder} disabled={loading} className="w-full rounded-md bg-rose-600 text-white py-2 hover:bg-rose-700">{loading ? 'Placing order…' : 'Confirm and pay'}</button>
                <button onClick={() => router.back()} className="w-full rounded-md border border-gray-200 py-2">Cancel</button>
              </div>

              <div className="mt-2 text-xs text-gray-400">You are confirming order from #{orderId ?? '-'}.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
