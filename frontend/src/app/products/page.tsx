"use client";

import { useEffect, useMemo, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useDebounce } from "@/hooks/use-debounce";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/home/Footer";
import ProductCard from "@/components/products/ProductCard";
import { apiService } from "@/lib/api";
import { Product } from "@/types/product";
import { Button } from "@/components/ui/Button";
import { SlidersHorizontal, X, Loader2 } from "lucide-react";
import { FilterSidebar } from "@/components/products/FilterSidebar";

type SortBy = "newest" | "price-low" | "price-high" | "popular" | string;

function ProductsIndexContent() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<{ categories: string[]; minPrice: number; maxPrice: number; sortBy: SortBy}>(
    { categories: [], minPrice: 0, maxPrice: 1000, sortBy: "newest" }
  );

  const params = useSearchParams();
  const categoryParam = params.get("category") || "";
  const searchParam = params.get("search") || params.get("q") || "";

  // Seed category filter from URL
  // Canonical categories used across app (display labels)
  const CATEGORY_OPTIONS = [
    "Tehnika",
    "Riided",
    "Aksessuaarid",
    "Sport & Vaba aeg",
    "Transport",
    "Konspektid",
    "Mööbel",
    "Muu",
  ];

  // Seed category filter from URL (case-insensitive mapping to canonical label)
  useEffect(() => {
    if (!categoryParam) return;
    const match = CATEGORY_OPTIONS.find(
      (c) => c.toLowerCase() === categoryParam.toLowerCase()
    );
    if (match && !filters.categories.includes(match)) {
      setFilters((f) => ({ ...f, categories: [match] }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categoryParam]);

  const debouncedQ = useDebounce(searchParam, 300);

  useEffect(() => {
    let cancelled = false;
    const fetchProducts = async () => {
      setIsLoading(true);
      try {
        const data = await apiService.getProducts({ q: debouncedQ });
        if (!cancelled) setProducts(Array.isArray(data) ? data : []);
      } catch (e) {
        console.error("Failed to fetch products", e);
        if (!cancelled) setProducts([]);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };
    fetchProducts();
    return () => { cancelled = true; };
  }, [debouncedQ]);

  const filteredProducts = useMemo(() => {
    const selectedCats = filters.categories.map((c) => c.toLowerCase());
    return (products || [])
      .filter((p) => {
        const cat = String(p.category ?? "").toLowerCase();
        if (selectedCats.length > 0 && !selectedCats.includes(cat)) return false;
        const price = Number(p.price ?? 0);
        if (price < filters.minPrice || price > filters.maxPrice) return false;
        return true;
      })
      .sort((a, b) => {
        if (filters.sortBy === "price-low") return Number(a.price ?? 0) - Number(b.price ?? 0);
        if (filters.sortBy === "price-high") return Number(b.price ?? 0) - Number(a.price ?? 0);
        const ad = a.createdAt ? new Date(a.createdAt).getTime() : 0;
        const bd = b.createdAt ? new Date(b.createdAt).getTime() : 0;
        return bd - ad;
      });
  }, [products, filters]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      {/* Align container, padding and max width with Home page */}
      <main className="flex-1 container py-10 max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-poppins text-2xl md:text-3xl font-bold text-foreground">
              {/* "Results for" -> "Tulemused otsingule" */}
              {debouncedQ ? `Tulemused otsingule "${debouncedQ}"` : "Sirvi kuulutusi"}
            </h1>
            <p className="text-muted-foreground mt-1">{filteredProducts.length} leitud eset</p>
          </div>
          <Button variant="outline" className="md:hidden gap-2" onClick={() => setShowFilters((s) => !s)}>
            {showFilters ? <X className="h-4 w-4" /> : <SlidersHorizontal className="h-4 w-4" />}
            Filtrid
          </Button>
        </div>

        {/* Sidebar + Grid with consistent spacing */}
        <div className="flex gap-6 lg:gap-8">
          <aside className={`${showFilters ? "block" : "hidden"} md:block w-full md:w-64 flex-shrink-0`}>
            <FilterSidebar filters={filters} onChange={setFilters} />
          </aside>

          <div className="flex-1 min-w-0">
            {isLoading ? (
              <div className="flex items-center justify-center py-16">
                <Loader2 className="h-8 w-8 animate-spin text-cherry" />
              </div>
            ) : (
              <>
                {/* Match card grid gaps to prototype */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
                  {filteredProducts.map((item) => (
                    <ProductCard key={item.id} product={item} />
                  ))}
                </div>

                {filteredProducts.length === 0 && !isLoading && (
                  <div className="text-center py-16">
                    <p className="text-muted-foreground">Filtritele vastavaid kuulutusi ei leitud</p>
                    <Button
                      variant="ghost"
                      className="mt-4"
                      onClick={() => setFilters({ categories: [], minPrice: 0, maxPrice: 1000, sortBy: "newest" })}
                    >
                      Tühista filtrid
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
export default function ProductsIndex() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <main className="flex-1 container py-6 max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-cherry" />
          </div>
        </main>
        <Footer />
      </div>
    }>
      <ProductsIndexContent />
    </Suspense>
  );
}