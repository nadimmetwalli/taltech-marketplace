'use client'

import { useEffect, useMemo, useState } from 'react'
import type { ProductCreationResponse } from '@/types/product'
import { useSearchParams, useRouter } from 'next/navigation'
import { apiService } from '@/lib/api'

const InfoIcon = () => (
  <svg className="w-4 h-4 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <path d="M12 16v-4M12 8h.01"/>
  </svg>
)

// Bank logos as simple text badges
const BankBadge = ({ name, color, textColor = 'white' }: { name: string; color: string; textColor?: string }) => (
  <div 
    className="px-3 py-2 rounded-lg border border-gray-200 text-sm font-semibold cursor-pointer hover:border-gray-300 transition-colors"
    style={{ backgroundColor: color, color: textColor }}
  >
    {name}
  </div>
)

export default function ClientConfirm() {
  const search = useSearchParams()
  const router = useRouter()
  const productId = Number(search.get('productId') ?? 0)
  const initialQty = Number(search.get('quantity') ?? 1)

  const [product, setProduct] = useState<ProductCreationResponse | null>(null)
  const [qty] = useState<number>(initialQty)
  const [shipping, setShipping] = useState<'omniva' | 'dpd' | 'smartposti' | 'pickup' | 'agreement'>('omniva')
  const [payment, setPayment] = useState<'yaga' | 'pangalink'>('pangalink')
  const [showPromoInput, setShowPromoInput] = useState(false)
  const [promoCode, setPromoCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [msg, setMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null)

  useEffect(() => {
    if (!productId) return
    let mounted = true
    apiService.getProductById(productId).then(p => {
      if (!mounted) return
      setProduct(p)
    }).catch((e) => {
      setMsg({ type: 'err', text: e instanceof Error ? e.message : 'Failed to load product' })
    })
    return () => { mounted = false }
  }, [productId])

  const unitPrice = useMemo(() => {
    if (!product) return 0
    return Number(product.price ?? 0)
  }, [product])

  const subtotal = useMemo(() => unitPrice * qty, [unitPrice, qty])
  
  const shippingCost: number = useMemo(() => {
    switch (shipping) {
      case 'omniva': return 2.95
      case 'dpd': return 2.95
      case 'smartposti': return 2.90
      case 'pickup': return 0
      case 'agreement': return 0
      default: return 0
    }
  }, [shipping])
  
  const total = useMemo(() => subtotal + shippingCost, [subtotal, shippingCost])

  async function confirmOrder() {
    if (!productId) return
    setLoading(true); setMsg(null)
    try {
      await apiService.createOrder({ productId, quantity: qty, customerName: 'web' })
      setMsg({ type: 'ok', text: `Tellimus esitatud: ${product?.name ?? ''} x${qty}.` })
      setTimeout(() => router.push('/orders'), 1000)
    } catch (e) {
      const message = e instanceof Error ? e.message : 'Tellimuse esitamine ebaõnnestus'
      setMsg({ type: 'err', text: message })
    } finally { setLoading(false) }
  }

  const shippingOptions = [
    { id: 'omniva' as const, name: 'Omniva', price: 2.95, brand: 'omniva' },
    { id: 'dpd' as const, name: 'DPD', price: 2.95, brand: 'dpd' },
    { id: 'smartposti' as const, name: 'SmartPosti', price: 2.90, brand: 'smartposti' },
    { id: 'pickup' as const, name: 'Ostja tuleb järele', price: 0, hasInfo: true },
    { id: 'agreement' as const, name: 'Kokkuleppel', price: 0, hasInfo: true },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white border-b border-gray-100">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => router.back()} 
              className="p-2 -ml-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <svg className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <h1 className="text-lg font-medium text-gray-900">Kinnita tellimus</h1>
          </div>
          <div className="text-lg font-semibold text-gray-900">
            € {total.toFixed(2)}
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-2xl mx-auto px-4 py-8">
        {msg && (
          <div className={`mb-6 rounded-xl px-4 py-3 text-sm ${msg.type==='ok' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-rose-50 text-rose-700 border border-rose-200'}`}>
            {msg.text}
          </div>
        )}

        {/* Product Section */}
        <section className="flex flex-col items-center text-center mb-10">
          <div className="w-40 h-40 rounded-xl bg-gray-100 overflow-hidden mb-4">
            {product && 'image' in product && product.image ? (
              <img src={product.image as string} alt={product.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-4xl text-gray-400 font-medium">
                {product ? (product.name || '').charAt(0).toUpperCase() : '…'}
              </div>
            )}
          </div>
          
          <div className="text-2xl font-semibold text-gray-900 mb-3">
            {unitPrice} €
          </div>
          
          <div className="text-gray-600 max-w-md">
            <p className="font-medium">{product?.name ?? 'Laen...'}</p>
            {product?.description && (
              <p className="text-sm text-gray-500 mt-1">{product.description}</p>
            )}
          </div>
        </section>

        {/* Shipping Section */}
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <svg className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
            </svg>
            <h2 className="text-base font-medium text-gray-900">Transpordiviis</h2>
          </div>

          <div className="space-y-0 divide-y divide-gray-100 border border-gray-200 rounded-xl overflow-hidden">
            {shippingOptions.map((option) => (
              <label
                key={option.id}
                className={`flex items-center justify-between px-4 py-4 cursor-pointer transition-colors hover:bg-gray-50 ${
                  shipping === option.id ? 'bg-gray-50' : 'bg-white'
                }`}
              >
                <div className="flex items-center gap-4">
                  <input
                    type="radio"
                    name="shipping"
                    checked={shipping === option.id}
                    onChange={() => setShipping(option.id)}
                    className="w-5 h-5 text-rose-600 border-gray-300 focus:ring-rose-500"
                  />
                  <span className="text-gray-900 font-medium">{option.name}</span>
                  {option.hasInfo && <InfoIcon />}
                  <span className="text-gray-500">+ {option.price} €</span>
                </div>
                <div className="text-sm text-gray-500 font-medium">
                  {option.brand}
                </div>
              </label>
            ))}
          </div>
        </section>

        {/* Payment Section */}
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <svg className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
            </svg>
            <h2 className="text-base font-medium text-gray-900">Makseviis</h2>
          </div>

          <div className="border border-gray-200 rounded-xl overflow-hidden">
            {/* marketplace  konto option */}
            <label
              className={`flex items-center justify-between px-4 py-4 cursor-pointer transition-colors hover:bg-gray-50 border-b border-gray-100 ${
                payment === 'yaga' ? 'bg-gray-50' : 'bg-white'
              }`}
            >
              <div className="flex items-center gap-4">
                <input
                  type="radio"
                  name="payment"
                  checked={payment === 'yaga'}
                  onChange={() => setPayment('yaga')}
                  className="w-5 h-5 text-rose-600 border-gray-300 focus:ring-rose-500"
                />
                <span className="text-gray-900 font-medium">Marketplace konto</span>
                <InfoIcon />
              </div>
              <div className="text-right">
                <div className="text-gray-900 font-medium">€ 0.00</div>
                <div className="text-xs text-gray-400">Šoppamiseks saadaval</div>
              </div>
            </label>

            {/* Pangalink option */}
            <div className={`${payment === 'pangalink' ? 'bg-gray-50' : 'bg-white'}`}>
              <label
                className="flex items-center gap-4 px-4 py-4 cursor-pointer"
              >
                <input
                  type="radio"
                  name="payment"
                  checked={payment === 'pangalink'}
                  onChange={() => setPayment('pangalink')}
                  className="w-5 h-5 text-rose-600 border-gray-300 focus:ring-rose-500"
                />
                <span className={`font-medium ${payment === 'pangalink' ? 'text-[#e4067e]' : 'text-gray-900'}`}>
                  Pangalink või kaart
                </span>
              </label>

              {/* Bank options - shown when pangalink is selected */}
              {payment === 'pangalink' && (
                <div className="px-4 pb-4">
                  <div className="flex flex-wrap gap-2">
                    <BankBadge name="Swedbank" color="#FF6600" />
                    <BankBadge name="SEB" color="#FFFFFF" textColor="#2D2D2D" />
                    <BankBadge name="LHV" color="#FFFFFF" textColor="#2D2D2D" />
                    <BankBadge name="Luminor" color="#7B1FA2" />
                    <BankBadge name="COOP" color="#FFFFFF" textColor="#00843D" />
                    <BankBadge name="Citadele" color="#E91E63" />
                    <BankBadge name="Revolut" color="#FFFFFF" textColor="#2D2D2D" />
                    <div className="px-3 py-2 rounded-lg border border-gray-200 text-sm font-semibold cursor-pointer hover:border-gray-300 transition-colors bg-white flex items-center gap-1">
                      <span className="text-[#1A1F71] font-bold">VISA</span>
                      <span className="text-[#FF5F00]">●</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Promo Code Section */}
        <section className="mb-8">
          {!showPromoInput ? (
            <button
              onClick={() => setShowPromoInput(true)}
              className="text-[#e4067e] text-sm font-medium hover:underline cursor-pointer"
            >
              Sul on sooduskood?
            </button>
          ) : (
            <div className="flex gap-2">
              <input
                type="text"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                placeholder="Sisesta sooduskood"
                className="flex-1 px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent"
              />
              <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">
                Rakenda
              </button>
            </div>
          )}
        </section>

        {/* Order Summary Section */}
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <svg className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
            </svg>
            <h2 className="text-base font-medium text-gray-900">Kokkuvõte</h2>
          </div>

          <div className="border border-gray-200 rounded-xl overflow-hidden">
            <div className="flex items-center justify-between px-4 py-4 border-b border-gray-100">
              <span className="text-gray-900 font-medium">Toote hind</span>
              <span className="text-gray-900">{subtotal} €</span>
            </div>
            <div className="flex items-center justify-between px-4 py-4 border-b border-gray-100">
              <span className="text-gray-900 font-medium">Transport</span>
              <span className={shipping ? 'text-gray-900' : 'text-gray-400'}>
                {shipping ? `${shippingCost.toFixed(2)} €` : 'Vali transpordiviis'}
              </span>
            </div>
            <div className="flex items-center justify-between px-4 py-4">
              <div className="flex items-center gap-2">
                <span className="text-gray-900 font-medium">Ostukaitse</span>
                <InfoIcon />
              </div>
              <span className="text-gray-400">Vali transpordiviis</span>
            </div>
          </div>

          {/* Total */}
          <div className="flex items-center justify-between mt-4 py-2">
            <span className="text-xl font-semibold text-gray-900">Kokku:</span>
            <span className="text-2xl font-bold text-gray-900">{total.toFixed(2)} €</span>
          </div>
        </section>

        {/* Confirm Button */}
        <section>
          <button
            onClick={() => router.push('/login')}
            className="w-full py-4 bg-[#e4067e] hover:bg-[#c9056e] text-white font-medium rounded-xl transition-colors cursor-pointer"
          >
            Ostmiseks logi sisse
          </button>
        </section>
      </main>
    </div>
  )
}
