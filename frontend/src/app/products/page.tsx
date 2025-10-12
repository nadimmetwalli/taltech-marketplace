import ProductList from '@/components/products/ProductList'

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-8">
      <div
        className="max-w-6xl mx-auto rounded-2xl shadow-xl p-8"
        style={{
          background: `linear-gradient(to bottom, #DB2777 20%, white 20%)`,
        }}
      >
        <h1
          className="text-3xl font-bold text-center mb-8"
          style={{
            color: 'white',
            WebkitTextStroke: '1px black', // adds black outline
          }}
        >
          Marketplace Products
        </h1>
        <ProductList />
      </div>
    </div>
  )
}
