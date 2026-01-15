"use client"

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { apiService } from '@/lib/api'
import type { OrderResponse } from '@/types/order'
import { PinkHover } from '@/components/ui/PinkHover'

export default function LikedItemsPage() {
  const [likedItems, setLikedItems] = useState<OrderResponse[]>([])
  const [loading, setLoading] = useState(false)
  const [msg, setMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null)
  const router = useRouter()

  async function loadLikedItems() {
    setLoading(true); setMsg(null)
    try {
      const data = await apiService.getOrders()
      setLikedItems(data)
      if (!data.length) setMsg({ type: 'ok', text: 'Sul pole veel meeldivaid tooteid.' })
    } catch (e) {
      const message = e instanceof Error ? e.message : 'Meeldivate toodete laadimine ebaõnnestus'
      setMsg({ type: 'err', text: message })
    } finally { setLoading(false) }
  }

  useEffect(() => { loadLikedItems() }, [])

  async function removeFromLiked(id: number) {
    if (!confirm(`Eemalda toode lemmikutest?`)) return
    setLoading(true); setMsg(null)
    try {
      // Delete the order/favorite item by calling the delete endpoint
      await fetch(`http://localhost:8081/api/orders/${id}`, { method: 'DELETE' })
      setLikedItems(items => items.filter(x => x.id !== id))
      setMsg({ type: 'ok', text: 'Toode eemaldatud lemmikutest.' })
    } catch (e) {
      const message = e instanceof Error ? e.message : 'Eemaldamine ebaõnnestus'
      setMsg({ type: 'err', text: message })
    } finally { setLoading(false) }
  }

  function viewProduct(productId: number) {
    router.push(`/products/${productId}`)
  }

  function buyNow(item: OrderResponse) {
    router.push(`/orders/confirm?productId=${item.productId}&quantity=1`)
  }

  function contactSeller(item: OrderResponse) {
    // TODO: Implement messaging - for now just show alert
    alert(`Kirjuta müüjale toote "${item.productName}" kohta`)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => router.back()} 
              className="p-2 -ml-2 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
            >
              <svg className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <h1 className="text-lg font-medium text-gray-900">Meeldivad tooted</h1>
          </div>
          <button 
            onClick={loadLikedItems} 
            className="p-2 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
            title="Värskenda"
          >
            <svg className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-6xl mx-auto px-4 py-6">
        {msg && (
          <div className={`mb-6 rounded-xl px-4 py-3 text-sm ${msg.type==='ok'
            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
            : 'bg-rose-50 text-rose-700 border border-rose-200'}`}>
            {msg.text}
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#e4067e]"></div>
          </div>
        ) : likedItems.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
              <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
              </svg>
            </div>
            <p className="text-gray-500">Sul pole veel meeldivaid tooteid.</p>
            <button 
              onClick={() => router.push('/products')}
              className="mt-4 text-[#e4067e] font-medium hover:underline cursor-pointer"
            >
              Sirvi tooteid →
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {likedItems.map(item => (
              <PinkHover key={item.id}>
                <div className="bg-white rounded-xl border border-gray-200 overflow-hidden flex flex-col h-full">
                  {/* Product image/placeholder - clickable */}
                  <div 
                    className="relative cursor-pointer"
                    onClick={() => viewProduct(item.productId)}
                  >
                    <div className="w-full aspect-square bg-gray-100 flex items-center justify-center text-4xl text-gray-300 font-medium">
                      {item.productName.charAt(0).toUpperCase()}
                    </div>
                    
                    {/* Heart button - top right */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        removeFromLiked(item.id)
                      }}
                      className="absolute top-2 right-2 p-2 bg-white/90 hover:bg-white rounded-full transition-colors cursor-pointer shadow-sm"
                      title="Eemalda lemmikutest"
                    >
                      <svg className="w-5 h-5 text-[#e4067e]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
                      </svg>
                    </button>
                  </div>

                  {/* Product info */}
                  <div 
                    className="p-3 flex-1 cursor-pointer hover:bg-gray-50 transition-colors"
                    onClick={() => viewProduct(item.productId)}
                  >
                    <p className="text-lg font-semibold text-gray-900">
                      €{(Number(item.lineTotal) / item.quantity).toFixed(2)}
                    </p>
                    <h3 className="text-sm text-gray-600 truncate mt-1">
                      {item.productName}
                    </h3>
                  </div>

                  {/* Action buttons */}
                  <div className="flex border-t border-gray-100">
                    <button
                      onClick={() => contactSeller(item)}
                      className="flex-1 py-2.5 text-xs font-medium text-gray-600 hover:bg-gray-50 transition-colors border-r border-gray-100 flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                      Kirjuta
                    </button>
                    <button
                      onClick={() => buyNow(item)}
                      className="flex-1 py-2.5 text-xs font-medium text-white bg-[#e4067e] hover:bg-[#c9056e] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                      </svg>
                      Osta
                    </button>
                  </div>
                </div>
              </PinkHover>
            ))}
          </div>
        )}
      </main>

      {/* Floating add product button */}
      <button
        onClick={() => router.push('/products/create')}
        className="fixed bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 px-5 py-3 bg-[#e4067e] hover:bg-[#c9056e] text-white font-medium rounded-full shadow-lg hover:shadow-xl transition-all cursor-pointer z-20"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
        </svg>
        Lisa toode
      </button>
    </div>
  )
}
