"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useDebounce } from "@/hooks/use-debounce";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/home/Footer";
import HeroSection from "@/components/home/HeroSection";
import CategoriesSection from "@/components/home/CategoriesSection";
import TrustBar from "@/components/home/TrustBar";
import { HomeSidebar } from "@/components/home/HomeSidebar";
import ProductCard from "@/components/products/ProductCard";
import { apiService } from "@/lib/api";
import { Product } from "@/types/product";
import Link from "next/link";
// Icons not used here; keep imports lean

function HomeContent() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const searchParams = useSearchParams();
  const activeCategoryParam = searchParams.get("category") || "";
  const CATEGORY_OPTIONS = [
    "Elektroonika",
    "Riided",
    "Aksessuaarid",
    "Sport & Vaba aeg",
    "Transport",
    "Konspektid",
    "Mööbel",
    "Muu",
  ];
  const activeCategory = CATEGORY_OPTIONS.find(
    (c) => c.toLowerCase() === activeCategoryParam.toLowerCase()
  ) || "";
  const qParam = searchParams.get("q") || "";
  const debouncedSearch = useDebounce(qParam, 300);

  // Fetch products when search term or category changes
  useEffect(() => {
    let cancelled = false;
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const data = await apiService.getProducts({
          q: debouncedSearch,
          category: activeCategory,
        });
        if (!cancelled) setProducts(Array.isArray(data) ? data as Product[] : []);
      } catch (e) {
        console.error("Failed to fetch products", e);
        if (!cancelled) setProducts([]);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };
    fetchData();
    return () => {
      cancelled = true;
    };
  }, [debouncedSearch, activeCategory]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1 container py-8 max-w-7xl mx-auto px-4">
        <div className="flex gap-8">
          {/* Left sticky sidebar */}
          <div className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-24">
              <HomeSidebar />
            </div>
          </div>

          {/* Right column */}
          <div className="flex-1 min-w-0">
            {/* Hero Section aligned with sidebar */}
            <HeroSection />

            {/* CategoriesSection */}
            <CategoriesSection />

            {/* Section header with View all link */}
            <div className="mt-6 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Värsked kuulutused</h2>
              <Link href="/products" className="text-sm text-cherry hover:underline">Vaata kõik</Link>
            </div>

            {/* Product grid */}
            <section className="py-8">
              {isLoading ? (
                <div className="text-sm text-muted-foreground">Laadin tooteid…</div>
              ) : products.length === 0 ? (
                <div className="text-sm text-muted-foreground">Tulemusi ei leitud.</div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
                  {products.map((item) => (
                    <ProductCard key={item.id} product={item} />
                  ))}
                </div>
              )}
            </section>

            {/* TrustBar (inside right column so sidebar stays sticky) */}
            <TrustBar />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default function Home() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <main className="flex-1 container py-8 max-w-7xl mx-auto px-4">
          <div className="text-sm text-muted-foreground">Laadin…</div>
        </main>
        <Footer />
      </div>
    }>
      <HomeContent />
    </Suspense>
  );
}
