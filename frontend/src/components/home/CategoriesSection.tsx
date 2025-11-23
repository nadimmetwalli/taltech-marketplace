import React from 'react';

const CategoriesSection = () => {
  const categories = [
    { name: "Electronics", icon: "💻" },
    { name: "Books", icon: "📚" },
    { name: "Furniture", icon: "🪑" },
    { name: "Clothing", icon: "👕" },
    { name: "Services", icon: "🔧" },
    { name: "Sports & Recreation", icon: "⚽" },
    { name: "Transportation", icon: "🚗" },
    { name: "Other", icon: "📦" }
  ];

  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Popular Categories
          </h3>
          <p className="text-lg text-gray-600">
            Find exactly what you&apos;re looking for
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <button
              key={index}
              className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-pink-500 hover:-translate-y-2 hover:shadow-lg transition-all duration-300 text-center group"
            >
              {/* Icon */}
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {category.icon}
              </div>

              {/* Category Name */}
              <h4 className="text-xl font-bold text-gray-900 group-hover:text-pink-600 transition-colors duration-300">
                {category.name}
              </h4>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CategoriesSection;