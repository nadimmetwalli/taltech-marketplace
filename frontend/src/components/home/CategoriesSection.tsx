import React from 'react';
import Link from 'next/link';
import { BookOpen, Sofa, Laptop, Bike, Shirt, MoreHorizontal, Volleyball, Watch } from "lucide-react";

const CategoriesSection = () => {

const categories = [
  { name: "Tehnika", icon: Laptop, color: "bg-purple-100 text-purple-600" },
  { name: "Riided", icon: Shirt, color: "bg-pink-100 text-pink-600" },
  { name: "Aksessuaarid", icon: Watch, color: "bg-green-100 text-green-600" },
  { name: "Sport & Vaba aeg", icon: Volleyball, color: "bg-orange-100 text-orange-600" },
  { name: "Transport", icon: Bike, color: "bg-red-100 text-red-600" },
  { name: "Konspektid", icon: BookOpen, color: "bg-blue-100 text-blue-600" },
  { name: "Mööbel", icon: Sofa, color: "bg-amber-100 text-amber-600" },
  { name: "Muu", icon: MoreHorizontal, color: "bg-gray-100 text-gray-600" },
];

  return (
    <section className="py-8 md:py-12">
      <div className="container mx-auto">
        <h2 className="font-poppins text-xl font-semibold text-foreground mb-6">
          Sirvi kategooriaid
        </h2>

        {/* Horizontal scroll on mobile, grid on desktop */}
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide md:grid md:grid-cols-4 lg:grid-cols-8 md:overflow-visible md:pb-0">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={`/?category=${encodeURIComponent(category.name.toLowerCase())}`}
              className="flex flex-col items-center gap-3 min-w-[80px] group"
            >
              <div className={`w-16 h-16 rounded-full ${category.color} flex items-center justify-center transition-transform group-hover:scale-110`}>
                <category.icon className="w-6 h-6" />
              </div>

              <span className="text-sm font-medium text-foreground whitespace-nowrap">
                {category.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CategoriesSection;