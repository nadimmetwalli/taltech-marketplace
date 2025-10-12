'use client'

import { useEffect, useMemo, useState } from 'react'
import { apiService } from '@/lib/api'
import type { Product } from '@/types/product'
import type { OrderResponse } from '@/types/order'
import { PinkHover } from '@/components/ui/PinkHover'

export default function OrdersPage() {
  const [tab, setTab] = useState<'create' | 'list'>('create')
  const [products, setProducts] = useState<Product[]>([])
  const [orders, setOrders] = useState<OrderResponse[]>([])
  const [loading, setLoading] = useState(false)
  const [msg, setMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null)

  // form
  const [productId, setProductId] = useState<number | ''>('')
  const [quantity, setQuantity] = useState<number | ''>('')
  const [customerName, setCustomerName] = useState('')

  const canSubmit = useMemo(
    () => productId !== '' && quantity !== '' && Number(quantity) > 0 && customerName.trim().length > 0,
    [productId, quantity, customerName]
  )

  useEffect(() => {
    apiService.getProducts().then(setProducts).catch(() => {})
  }, [])

  const loadOrders = async () => {
    setLoading(true); setMsg(null)
    try {
      const data = await apiService.getOrders()
      setOrders(data)
      if (data.length === 0) setMsg({ type: 'ok', text: 'No orders yet.' })
    } catch (e: any) {
      setMsg({ type: 'err', text: e.message ?? 'Failed to load orders' })
    } finally { setLoading(false) }
  }

  useEffect(() => { if (tab === 'list') loadOrders() }, [tab])

  const createOrder = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!canSubmit) return
    setLoading(true); setMsg(null)
    try {
      const created = await apiService.createOrder({
        productId: Number(productId),
        quantity: Number(quantity),
        customerName: customerName.trim(),
      })
      setMsg({ type: 'ok', text: `Order #${created.id} created for ${created.productName}.` })
      setProductId(''); setQuantity(''); setCustomerName('')
      if (tab === 'list') loadOrders()
    } catch (e: any) {
      setMsg({ type: 'err', text: e.message ?? 'Create failed' })
    } finally { setLoading(false) }
  }

  const deleteOrder = async (id: number) => {
    if (!confirm(`Delete order #${id}?`)) return
    setLoading(true); setMsg(null)
    try {
      await apiService.deleteOrder(id)
      setOrders(o => o.filter(x => x.id !== id))
      setMsg({ type: 'ok', text: `Order #${id} deleted.` })
    } catch (e: any) {
      setMsg({ type: 'err', text: e.message ?? 'Delete failed' })
    } finally { setLoading(false) }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-rose-50 flex items-center justify-center p-6">
      <div className="w-full max-w-xl">
        <div className="bg-white/90 backdrop-blur rounded-2xl shadow-xl border border-rose-100">
          {/* Header */}
          <div className="flex flex-col items-center gap-2 pt-10">
            <div className="h-14 w-14 rounded-full bg-gradient-to-tr from-fuchsia-500 to-rose-500 grid place-items-center text-white text-2xl font-bold shadow-md">✨</div>
            <h1 className="text-2xl font-semibold text-gray-900">TalTech Marketplace</h1>
            <p className="text-gray-500 text-sm -mt-1 mb-4">Create and manage orders</p>
          </div>

          {/* Tabs */}
          <div className="px-6">
            <div className="flex rounded-xl bg-rose-50 p-1 mb-6">
              <button onClick={() => setTab('create')}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition ${tab==='create'
                  ? 'bg-gradient-to-r from-fuchsia-500 to-rose-500 text-white shadow'
                  : 'text-gray-600 hover:bg-white'}`}>
                Create Order
              </button>
              <button onClick={() => setTab('list')}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition ${tab==='list'
                  ? 'bg-gradient-to-r from-fuchsia-500 to-rose-500 text-white shadow'
                  : 'text-gray-600 hover:bg-white'}`}>
                Orders List
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="px-6 pb-8">
            {msg && (
              <div className={`mb-4 rounded-lg px-4 py-3 text-sm ${msg.type==='ok'
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                : 'bg-rose-50 text-rose-700 border border-rose-200'}`}>
                {msg.text}
              </div>
            )}

            {tab === 'create' ? (
              <form onSubmit={createOrder} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Product</label>
                  <select
                    value={productId}
                    onChange={(e) => setProductId(e.target.value === '' ? '' : Number(e.target.value))}
                    className="w-full rounded-lg border border-gray-200 px-3 py-2 outline-none focus:ring-2 focus:ring-rose-400"
                    required
                  >
                    <option value="">Select a product…</option>
                    {products.map(p => (
                      <option key={p.id} value={p.id}>
                        {p.name} — €{Number(p.price).toFixed(2)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
                  <input
                    type="number" min={1}
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value === '' ? '' : Number(e.target.value))}
                    placeholder="e.g. 2"
                    className="w-full rounded-lg border border-gray-200 px-3 py-2 outline-none focus:ring-2 focus:ring-rose-400"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Your name</label>
                  <input
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Roger"
                    className="w-full rounded-lg border border-gray-200 px-3 py-2 outline-none focus:ring-2 focus:ring-rose-400"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={!canSubmit || loading}
                  className="w-full mt-2 rounded-lg bg-gradient-to-r from-fuchsia-500 to-rose-500 text-white font-medium py-2.5 shadow hover:opacity-95 disabled:opacity-60"
                >
                  {loading ? 'Submitting…' : 'Create Order'}
                </button>
              </form>
            ) : (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-lg font-medium text-gray-900">Orders</h2>
                  <button onClick={loadOrders} className="rounded-md border border-gray-200 px-3 py-1.5 text-sm hover:bg-gray-50">
                    Refresh
                  </button>
                </div>

                {loading ? (
                  <p className="text-sm text-gray-500">Loading…</p>
                ) : orders.length === 0 ? (
                  <p className="text-sm text-gray-500">No orders yet.</p>
                ) : (
                  <ul className="space-y-2">
                    {orders.map(o => (
                      <PinkHover key={o.id}>
                        <li className="rounded-lg border border-gray-200 p-3 flex items-center justify-between bg-white">
                          <div className="text-sm">
                            <div className="font-medium text-gray-900">
                              #{o.id} • {o.productName} <span className="text-gray-500">x{o.quantity}</span>
                            </div>
                            <div className="text-gray-500">
                              Total: €{Number(o.lineTotal).toFixed(2)} • {new Date(o.createdAt).toLocaleString()}
                            </div>
                          </div>
                          <button
                            onClick={() => deleteOrder(o.id)}
                            className="rounded-md bg-rose-100 text-rose-700 px-3 py-1.5 text-sm hover:bg-rose-200"
                          >
                            Delete
                          </button>
                        </li>
                      </PinkHover>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>

        <p className="text-center text-[11px] text-gray-500 mt-4">
          © {new Date().getFullYear()} TalTech Marketplace. All rights reserved.
        </p>
      </div>
    </div>
  )
}
