'use client'

import { useEffect, useState } from 'react'
import { apiService } from '@/lib/api'
import type { OrderResponse } from '@/types/order'
import { PinkHover } from '@/components/ui/PinkHover'

export default function OrdersPage() {
  const [orders, setOrders] = useState<OrderResponse[]>([])
  const [loading, setLoading] = useState(false)
  const [msg, setMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null)

  async function loadOrders() {
    setLoading(true); setMsg(null)
    try {
      const data = await apiService.getOrders()
      setOrders(data)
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
      setMsg({ type: 'ok', text: `Order #${id} deleted.` })
    } catch (e) {
      const message = e instanceof Error ? e.message : 'Delete failed'
      setMsg({ type: 'err', text: message })
    } finally { setLoading(false) }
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
        </div>

        <p className="text-center text-[11px] text-gray-500 mt-4">
          © {new Date().getFullYear()} TalTech Marketplace. All rights reserved.
        </p>
      </div>
    </div>
  )
}
