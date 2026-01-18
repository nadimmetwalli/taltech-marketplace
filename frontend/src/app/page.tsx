"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/home/Footer";
import HeroSection from "@/components/home/HeroSection";
import CategoriesSection from "@/components/home/CategoriesSection";
import TrustBar from "@/components/home/TrustBar";
import { HomeSidebar } from "@/components/home/HomeSidebar";
import ProductCard from "@/components/products/ProductCard";
import { apiService } from "@/lib/api";
import { Product } from "@/types/product";
import { Loader2, LayoutGrid } from "lucide-react";
import { useDebounce } from "@/hooks/use-debounce";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // 1. Fetch ALL listings from the Backend
  useEffect(() => {
    const fetchAllProducts = async () => {
      try {
        const data = await apiService.getProducts();
        setProducts(data);
      } catch (error) {
        console.error("Failed to fetch marketplace data", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchAllProducts();
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        <div className="container py-12 max-w-7xl mx-auto px-4">
          <div className="flex gap-8">
            {/* Sidebar: sticky on large screens */}
            <div className="hidden lg:block w-64 flex-shrink-0">
              <div className="sticky top-24">
                <HomeSidebar />
              </div>
            </div>
            
            <div className="flex-1 min-w-0">
              {/* Hero Section aligned with sidebar */}
              <HeroSection />

              <CategoriesSection />

              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2 mt-8">
                  <LayoutGrid className="h-5 w-5 text-cherry" />
                  <h2 className="font-poppins text-2xl font-bold text-foreground">
                    Värsked kuulutused
                  </h2>
                </div>
                <p className="text-sm text-muted-foreground">
                  {products.length} eset müügil
                </p>
              </div>

              {/* Loading State */}
              {isLoading ? (
                <div className="flex flex-col items-center justify-center py-20 gap-4">
                  <Loader2 className="h-10 w-10 animate-spin text-cherry" />
                  <p className="text-muted-foreground animate-pulse">Laeme kuulutusi...</p>
                </div>
              ) : products.length === 0 ? (
                /* Empty State */
                <div className="text-center py-20 bg-card rounded-3xl border border-border border-dashed">
                  <h3 className="text-xl font-medium mb-2">Turg on hetkel tühi</h3>
                  <p className="text-muted-foreground">Ole esimene ja pane oma ese müüki!</p>
                </div>
              ) : (
                /* Real Product Grid */
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
                  {products.map((item) => (
                    <ProductCard key={item.id} product={item} />
                  ))}
                </div>
              )}

              {/* Trust bar sits in the content column */}
              <div className="mt-12">
                <TrustBar />
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
