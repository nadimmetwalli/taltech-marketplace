"use client"

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { apiService } from '@/lib/api'
import type { OrderResponse } from '@/types/order'
import { PinkHover } from '@/components/ui/PinkHover'

export default function OrdersPage() {
  const [orders, setOrders] = useState<OrderResponse[]>([])
  const [loading, setLoading] = useState(false)
  const [msg, setMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null)
  const [quantities, setQuantities] = useState<Record<number, number>>({})

  async function loadOrders() {
    setLoading(true); setMsg(null)
    try {
      const data = await apiService.getOrders()
      setOrders(data)
      // initialize local quantities for re-ordering
      const q: Record<number, number> = {}
      data.forEach((o: OrderResponse) => { q[o.id] = o.quantity ?? 1 })
      setQuantities(q)
      if (!data.length) setMsg({ type: 'ok', text: 'No orders yet.' })
    } catch (e) {
      const message = e instanceof Error ? e.message : 'Failed to load orders'
      setMsg({ type: 'err', text: message })
    } finally { setLoading(false) }
  }

  useEffect(() => { loadOrders() }, [])

  async function deleteOrder(id: number) {
    if (!confirm(`Delete order #${id}?`)) return
    setLoading(true); setMsg(null)
    try {
      await apiService.deleteOrder(id)
      setOrders(o => o.filter(x => x.id !== id))
      setQuantities(q => { const nq = { ...q }; delete nq[id]; return nq })
      setMsg({ type: 'ok', text: `Order #${id} deleted.` })
    } catch (e) {
      const message = e instanceof Error ? e.message : 'Delete failed'
      setMsg({ type: 'err', text: message })
    } finally { setLoading(false) }
  }

  function changeQuantity(orderId: number, delta: number) {
    setQuantities(q => {
      const cur = q[orderId] ?? 1
      const next = Math.max(1, cur + delta)
      return { ...q, [orderId]: next }
    })
  }

  const router = useRouter()

  function buyAgain(orderId: number) {
    const order = orders.find(o => o.id === orderId)
    if (!order) return
    const qty = quantities[orderId] ?? order.quantity ?? 1
    const url = `/orders/confirm?productId=${order.productId}&quantity=${qty}&orderId=${order.id}`
    router.push(url)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-rose-50 flex items-center justify-center p-6">
      <div className="w-full max-w-xl">
        <div className="bg-white/90 backdrop-blur rounded-2xl shadow-xl border border-rose-100">
          <div className="flex flex-col items-center gap-2 pt-10">
            <div className="h-14 w-14 rounded-full bg-gradient-to-tr from-fuchsia-500 to-rose-500 grid place-items-center text-white text-2xl font-bold shadow-md"></div>
            <h1 className="text-2xl font-semibold text-gray-900">TalTech Marketplace</h1>
            <p className="text-gray-500 text-sm -mt-1 mb-4">Orders</p>
          </div>

          <div className="px-6 pb-8">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-gray-600">Orders created from product cards</span>
              <button onClick={loadOrders} className="rounded-md border border-gray-200 px-3 py-1.5 text-sm hover:bg-gray-50">
                Refresh
              </button>
            </div>

            {msg && (
              <div className={`mb-4 rounded-lg px-4 py-3 text-sm ${msg.type==='ok'
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                : 'bg-rose-50 text-rose-700 border border-rose-200'}`}>
                {msg.text}
              </div>
            )}

            {loading ? (
              <p className="text-sm text-gray-500">Loading…</p>
            ) : orders.length === 0 ? (
              <p className="text-sm text-gray-500">No orders yet.</p>
            ) : (
              <ul className="space-y-3">
                {orders.map(o => (
                  <PinkHover key={o.id}>
                    <li className="rounded-2xl border border-gray-100 p-4 flex items-center gap-4 bg-white">
                      <div className="flex-shrink-0 h-14 w-14 rounded-lg bg-rose-50 grid place-items-center text-rose-600 font-semibold">
                        {o.productName.charAt(0).toUpperCase()}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-4">
                          <div className="text-sm font-medium text-gray-900 truncate">{o.productName}</div>
                          <div className="text-sm text-gray-500">€{(Number(o.lineTotal) / o.quantity).toFixed(2)} ea</div>
                        </div>
                        <div className="text-xs text-gray-400 mt-1">Order #{o.id} • {new Date(o.createdAt).toLocaleString()}</div>

                        <div className="mt-3 flex items-center justify-between gap-4">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => changeQuantity(o.id, -1)}
                              aria-label="Decrease quantity"
                              className="h-8 w-8 rounded-md border border-gray-200 bg-white text-gray-700 grid place-items-center hover:bg-gray-50"
                            >-</button>
                            <div className="min-w-[40px] text-center text-sm">{quantities[o.id] ?? o.quantity}</div>
                            <button
                              onClick={() => changeQuantity(o.id, 1)}
                              aria-label="Increase quantity"
                              className="h-8 w-8 rounded-md border border-gray-200 bg-white text-gray-700 grid place-items-center hover:bg-gray-50"
                            >+</button>
                          </div>

                          <div className="flex items-center gap-2">
                            <div className="text-sm font-semibold text-gray-900">€{Number(o.lineTotal).toFixed(2)}</div>
                            <button
                              onClick={() => buyAgain(o.id)}
                              className="ml-2 rounded-md bg-rose-600 text-white px-3 py-1.5 text-sm hover:bg-rose-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
                            >Buy</button>
                            <button
                              onClick={() => deleteOrder(o.id)}
                              title="Delete order"
                              aria-label={`Delete order ${o.id}`}
                              className="ml-2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-rose-200 bg-white text-rose-500 shadow-sm hover:bg-rose-50"
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                                <path fillRule="evenodd" d="M9.75 3A1.75 1.75 0 0 1 11.5 1.25h1A1.75 1.75 0 0 1 14.25 3V4H18a.75.75 0 0 1 0 1.5h-.39l-.71 12.02A2.75 2.75 0 0 1 14.16 20.25H9.84A2.75 2.75 0 0 1 7.1 17.52L6.39 5.5H6A.75.75 0 0 1 6 4h3.75V3Zm1.5 1h1.5V3a.25.25 0 0 0-.25-.25h-1a.25.25 0 0 0-.25.25v1Zm-2.9 1.5 0.68 11.43c.04.64.57 1.14 1.21 1.14h4.32c.64 0 1.17-.5 1.21-1.14L15.75 5.5H8.35Zm2.15 2a.75.75 0 0 1 .75.75v6.5a.75.75 0 0 1-1.5 0v-6.5a.75.75 0 0 1 .75-.75Zm3 0a.75.75 0 0 1 .75.75v6.5a.75.75 0 0 1-1.5 0v-6.5a.75.75 0 0 1 .75-.75Z" clipRule="evenodd" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      </div>
                    </li>
                  </PinkHover>
                ))}
              </ul>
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
